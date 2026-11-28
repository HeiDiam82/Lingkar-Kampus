import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { loginUser, registerUser } from './api';
import {
  DEFAULT_USER_PROFILE,
  loadUserProfile,
  saveUserProfile,
} from './profile';
import type { AuthSession, AuthUser, RegisterPayload } from './types';

const AUTH_SESSION_KEY = '@lingkarkampus/auth_session';

interface AuthContextValue {
  session: AuthSession | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (payload: RegisterPayload) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function syncUserProfileFromAuth(user: AuthUser) {
  try {
    const existing = await loadUserProfile();
    await saveUserProfile({
      ...existing,
      nama: user.nama || existing.nama || DEFAULT_USER_PROFILE.nama,
      kampusJurusan:
        user.kampus_jurusan ||
        existing.kampusJurusan ||
        DEFAULT_USER_PROFILE.kampusJurusan,
      areaKos:
        existing.kosLat !== null
          ? existing.areaKos
          : user.area_kos || existing.areaKos || DEFAULT_USER_PROFILE.areaKos,
      noHp: user.no_hp || existing.noHp,
    });
  } catch {
    // Abaikan jika gagal sinkronisasi profil lokal
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(AUTH_SESSION_KEY)
      .then((raw) => {
        if (!active || !raw) {
          return;
        }
        try {
          const parsed = JSON.parse(raw) as AuthSession;
          if (parsed?.token && parsed?.user?.email) {
            setSession(parsed);
          }
        } catch {
          // Abaikan sesi korup
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const nextSession = await loginUser({ email, password });
    await AsyncStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(nextSession));
    await syncUserProfileFromAuth(nextSession.user);
    setSession(nextSession);
  }, []);

  const signUp = useCallback(async (payload: RegisterPayload) => {
    const nextSession = await registerUser(payload);
    await AsyncStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(nextSession));
    await syncUserProfileFromAuth(nextSession.user);
    setSession(nextSession);
  }, []);

  const signOut = useCallback(async () => {
    await AsyncStorage.removeItem(AUTH_SESSION_KEY);
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      session,
      isLoading,
      signIn,
      signUp,
      signOut,
    }),
    [session, isLoading, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return ctx;
}

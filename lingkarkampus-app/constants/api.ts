import Constants from 'expo-constants';
import { Alert, Linking, Platform } from 'react-native';
import type {
  ApiResponse,
  AuthSession,
  CreateJasaTeknisPayload,
  CreateKebutuhanHarianPayload,
  JasaTeknis,
  KebutuhanHarian,
  LoginPayload,
  RegisterPayload,
} from './types';

function resolveApiBaseUrl(): string {
  const envUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }

  if (__DEV__) {
    const hostUri = Constants.expoConfig?.hostUri;
    if (hostUri) {
      const host = hostUri.split(':')[0];
      if (host && host !== 'localhost' && host !== '127.0.0.1') {
        return `http://${host}:3000`;
      }
    }
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3000';
  }
  return 'http://localhost:3000';
}

export const API_BASE_URL = resolveApiBaseUrl();

const REQUEST_TIMEOUT_MS = 12000;

async function requestJson<T>(
  path: string,
  options?: { method?: 'GET' | 'POST'; body?: unknown }
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const method = options?.method ?? 'GET';

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(method === 'POST' ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(method === 'POST' && options?.body !== undefined
        ? { body: JSON.stringify(options.body) }
        : {}),
      signal: controller.signal,
    });

    const payload = (await response.json().catch(() => null)) as ApiResponse<T> | null;

    if (!response.ok || !payload?.success || payload.data === undefined) {
      const serverMessage = payload?.message;
      throw new Error(serverMessage || `Server mengembalikan status ${response.status}`);
    }

    return payload.data;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error(
        'Permintaan ke server habis waktu. Pastikan koneksi internet dan backend aktif.'
      );
    }
    if (error instanceof TypeError) {
      throw new Error(
        'Tidak dapat terhubung ke server API. Periksa koneksi internet atau alamat server.'
      );
    }
    throw error instanceof Error
      ? error
      : new Error('Terjadi kesalahan saat berkomunikasi dengan server.');
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchJasaTeknis(params?: {
  search?: string;
  kategori?: string;
}): Promise<JasaTeknis[]> {
  const query = new URLSearchParams();
  if (params?.search?.trim()) {
    query.set('search', params.search.trim());
  }
  if (params?.kategori?.trim()) {
    query.set('kategori', params.kategori.trim());
  }
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return requestJson<JasaTeknis[]>(`/api/jasa-teknis${suffix}`);
}

export async function fetchJasaTeknisById(id: string | number): Promise<JasaTeknis> {
  const safeId = encodeURIComponent(String(id).trim());
  return requestJson<JasaTeknis>(`/api/jasa-teknis/${safeId}`);
}

export async function createJasaTeknis(
  payload: CreateJasaTeknisPayload
): Promise<JasaTeknis> {
  return requestJson<JasaTeknis>('/api/jasa-teknis', {
    method: 'POST',
    body: payload,
  });
}

export async function fetchKebutuhanHarian(params?: {
  search?: string;
  kategori?: string;
  antar_jemput?: boolean;
}): Promise<KebutuhanHarian[]> {
  const query = new URLSearchParams();
  if (params?.search?.trim()) {
    query.set('search', params.search.trim());
  }
  if (params?.kategori?.trim()) {
    query.set('kategori', params.kategori.trim());
  }
  if (typeof params?.antar_jemput === 'boolean') {
    query.set('antar_jemput', String(params.antar_jemput));
  }
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return requestJson<KebutuhanHarian[]>(`/api/kebutuhan-harian${suffix}`);
}

export async function fetchKebutuhanHarianById(
  id: string | number
): Promise<KebutuhanHarian> {
  const safeId = encodeURIComponent(String(id).trim());
  return requestJson<KebutuhanHarian>(`/api/kebutuhan-harian/${safeId}`);
}

export async function createKebutuhanHarian(
  payload: CreateKebutuhanHarianPayload
): Promise<KebutuhanHarian> {
  return requestJson<KebutuhanHarian>('/api/kebutuhan-harian', {
    method: 'POST',
    body: payload,
  });
}

export async function loginUser(payload: LoginPayload): Promise<AuthSession> {
  return requestJson<AuthSession>('/api/auth/login', {
    method: 'POST',
    body: payload,
  });
}

export async function registerUser(
  payload: RegisterPayload
): Promise<AuthSession> {
  return requestJson<AuthSession>('/api/auth/register', {
    method: 'POST',
    body: payload,
  });
}

export function buildWhatsAppUrl(noWa: string, message: string): string {
  const digitsOnly = String(noWa ?? '').replace(/\D/g, '');
  const normalized = digitsOnly.startsWith('0')
    ? `62${digitsOnly.slice(1)}`
    : digitsOnly;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export async function openExternalUrl(
  url: string,
  fallbackTitle = 'Gagal Membuka Tautan'
): Promise<void> {
  try {
    const trimmed = String(url ?? '').trim();
    if (!trimmed) {
      Alert.alert(fallbackTitle, 'Tautan tidak tersedia.');
      return;
    }
    await Linking.openURL(trimmed);
  } catch {
    Alert.alert(
      fallbackTitle,
      'Tidak dapat membuka aplikasi terkait. Pastikan aplikasi terpasang atau coba lagi.'
    );
  }
}

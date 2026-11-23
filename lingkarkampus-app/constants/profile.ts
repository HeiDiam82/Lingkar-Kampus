import AsyncStorage from '@react-native-async-storage/async-storage';

export const APP_INFO = {
  name: 'LingkarKampus',
  version: '1.0.0',
  tagline: 'Direktori Jasa Teknis Kuliah & Kebutuhan Harian Anak Kos',
  description:
    'LingkarKampus membantu mahasiswa perantauan menemukan layanan darurat akademik (servis laptop/HP, print 24 jam, toko alat tulis) serta kebutuhan harian kos (laundry, galon/gas, bengkel, katering) dengan informasi harga transparan dan akses cepat ke WhatsApp serta Google Maps.',
  githubUrl: 'https://github.com/HeiDiam82/Lingkar-Kampus',
} as const;

export interface UserProfile {
  nama: string;
  kampusJurusan: string;
  areaKos: string;
  noHp: string;
  utamakanAntarJemput: boolean;
}

export const DEFAULT_USER_PROFILE: UserProfile = {
  nama: 'Pengguna LingkarKampus',
  kampusJurusan: 'Mahasiswa',
  areaKos: 'Sekitar Kampus',
  noHp: '',
  utamakanAntarJemput: true,
};

const USER_PROFILE_STORAGE_KEY = '@lingkarkampus/user_profile';

export async function loadUserProfile(): Promise<UserProfile> {
  try {
    const raw = await AsyncStorage.getItem(USER_PROFILE_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_USER_PROFILE;
    }
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      nama: parsed.nama?.trim() || DEFAULT_USER_PROFILE.nama,
      kampusJurusan:
        parsed.kampusJurusan?.trim() || DEFAULT_USER_PROFILE.kampusJurusan,
      areaKos: parsed.areaKos?.trim() || DEFAULT_USER_PROFILE.areaKos,
      noHp: parsed.noHp?.trim() || '',
      utamakanAntarJemput:
        typeof parsed.utamakanAntarJemput === 'boolean'
          ? parsed.utamakanAntarJemput
          : DEFAULT_USER_PROFILE.utamakanAntarJemput,
    };
  } catch {
    return DEFAULT_USER_PROFILE;
  }
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  await AsyncStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(profile));
}

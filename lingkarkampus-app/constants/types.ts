export interface JasaTeknis {
  id: number;
  nama_tempat: string;
  kategori: string;
  foto_url: string;
  jam_buka: string;
  estimasi_harga: string;
  alamat: string;
  deskripsi: string;
  no_wa: string;
  maps_url: string;
  created_at: string;
}

export interface KebutuhanHarian {
  id: number;
  nama_tempat: string;
  kategori: string;
  foto_url: string;
  tarif_dasar: string;
  antar_jemput: boolean;
  ketentuan_antar_jemput: string | null;
  jam_operasional: string;
  alamat: string;
  deskripsi: string;
  no_wa: string;
  maps_url: string;
  created_at: string;
}

export type CreateJasaTeknisPayload = Omit<JasaTeknis, 'id' | 'created_at'>;

export type CreateKebutuhanHarianPayload = Omit<
  KebutuhanHarian,
  'id' | 'created_at'
>;

export interface AuthUser {
  id: number;
  nama: string;
  email: string;
  kampus_jurusan: string;
  area_kos: string;
  no_hp: string;
  role: string;
  created_at: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  nama: string;
  email: string;
  password: string;
  kampus_jurusan?: string;
  area_kos?: string;
  no_hp?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

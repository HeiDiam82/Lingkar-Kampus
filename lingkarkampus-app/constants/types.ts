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

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

import type { ImageSource } from 'expo-image';

const CATEGORY_IMAGES = {
  servisLaptop: require('@/assets/images/cat-servis-laptop.jpg') as ImageSource,
  print24Jam: require('@/assets/images/cat-print-24jam.jpg') as ImageSource,
  alatTulis: require('@/assets/images/cat-alat-tulis.jpg') as ImageSource,
  laundry: require('@/assets/images/cat-laundry.jpg') as ImageSource,
  galonGas: require('@/assets/images/cat-galon-gas.jpg') as ImageSource,
  bengkel: require('@/assets/images/cat-bengkel.jpg') as ImageSource,
  katering: require('@/assets/images/cat-katering.jpg') as ImageSource,
} as const;

export const HERO_BANNER_IMAGES = {
  jasaTeknis: CATEGORY_IMAGES.servisLaptop,
  kebutuhanHarian: CATEGORY_IMAGES.laundry,
} as const;

export function getCategoryImage(kategori: string): ImageSource {
  const key = (kategori || '').toLowerCase();

  if (key.includes('servis') || key.includes('laptop') || key.includes('hp')) {
    return CATEGORY_IMAGES.servisLaptop;
  }
  if (key.includes('fotokopi') || key.includes('print') || key.includes('copy')) {
    return CATEGORY_IMAGES.print24Jam;
  }
  if (key.includes('tulis') || key.includes('atk') || key.includes('stationery')) {
    return CATEGORY_IMAGES.alatTulis;
  }
  if (key.includes('laundry')) {
    return CATEGORY_IMAGES.laundry;
  }
  if (key.includes('galon') || key.includes('gas') || key.includes('air')) {
    return CATEGORY_IMAGES.galonGas;
  }
  if (key.includes('bengkel') || key.includes('tambal') || key.includes('motor')) {
    return CATEGORY_IMAGES.bengkel;
  }
  if (key.includes('katering') || key.includes('catering') || key.includes('makan')) {
    return CATEGORY_IMAGES.katering;
  }

  return CATEGORY_IMAGES.servisLaptop;
}

export function resolveServiceImageSource(
  fotoUrl: string | null | undefined,
  kategori: string
): ImageSource {
  const trimmed = (fotoUrl || '').trim();
  if (!trimmed || trimmed.includes('placehold.co')) {
    return getCategoryImage(kategori);
  }
  return { uri: trimmed };
}

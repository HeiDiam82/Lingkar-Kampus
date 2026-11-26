export const DEFAULT_MAP_CENTER = {
  lat: -7.0505,
  lng: 110.44,
} as const;

export interface PlaceSearchResult {
  id: string;
  title: string;
  subtitle: string;
  fullAddress: string;
  lat: number;
  lng: number;
}

interface PhotonFeature {
  geometry?: {
    coordinates?: [number, number];
  };
  properties?: {
    osm_id?: number;
    name?: string;
    street?: string;
    housenumber?: string;
    suburb?: string;
    district?: string;
    city?: string;
    state?: string;
    country?: string;
  };
}

interface NominatimItem {
  place_id?: number;
  lat?: string;
  lon?: string;
  display_name?: string;
  name?: string;
  address?: {
    road?: string;
    suburb?: string;
    village?: string;
    city_district?: string;
    city?: string;
    town?: string;
    county?: string;
    state?: string;
  };
}

const REQUEST_TIMEOUT_MS = 8000;

function formatPhotonResult(
  feature: PhotonFeature,
  index: number
): PlaceSearchResult | null {
  const coords = feature.geometry?.coordinates;
  if (!coords || coords.length < 2) {
    return null;
  }
  const [lng, lat] = coords;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null;
  }

  const p = feature.properties ?? {};
  const streetLine = [p.street, p.housenumber].filter(Boolean).join(' ');
  const title = p.name || streetLine || p.suburb || p.city || 'Lokasi';
  const areaParts = [
    streetLine && streetLine !== title ? streetLine : '',
    p.suburb,
    p.district,
    p.city,
    p.state,
  ].filter(Boolean);
  const subtitle = areaParts.join(', ') || 'Indonesia';
  const fullAddress = [title, ...areaParts.filter((part) => part !== title)]
    .filter(Boolean)
    .join(', ');

  return {
    id: `photon-${p.osm_id ?? index}-${lat.toFixed(5)}-${lng.toFixed(5)}`,
    title,
    subtitle,
    fullAddress: fullAddress || title,
    lat,
    lng,
  };
}

function formatNominatimResult(
  item: NominatimItem,
  index: number
): PlaceSearchResult | null {
  const lat = Number(item.lat);
  const lng = Number(item.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null;
  }
  const display = item.display_name || '';
  const parts = display
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  const title = item.name || parts[0] || 'Lokasi';
  const subtitle = parts.slice(1, 4).join(', ') || 'Indonesia';

  return {
    id: `nom-${item.place_id ?? index}-${lat.toFixed(5)}`,
    title,
    subtitle,
    fullAddress: parts.slice(0, 4).join(', ') || title,
    lat,
    lng,
  };
}

async function fetchJsonWithTimeout<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'LingkarKampusApp/1.0 (Student Mobile Project)',
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function searchPlaces(
  query: string,
  bias?: { lat: number; lng: number }
): Promise<PlaceSearchResult[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }

  try {
    const params = new URLSearchParams({
      q: trimmed,
      limit: '6',
    });
    if (bias) {
      params.set('lat', String(bias.lat));
      params.set('lon', String(bias.lng));
    }
    const data = await fetchJsonWithTimeout<{ features?: PhotonFeature[] }>(
      `https://photon.komoot.io/api/?${params.toString()}`
    );
    const formatted = (data.features ?? [])
      .map(formatPhotonResult)
      .filter((item): item is PlaceSearchResult => item !== null);
    if (formatted.length > 0) {
      return formatted;
    }
  } catch {
    // Fallback to Nominatim below
  }

  try {
    const params = new URLSearchParams({
      format: 'jsonv2',
      countrycodes: 'id',
      limit: '6',
      q: trimmed,
      'accept-language': 'id',
    });
    const data = await fetchJsonWithTimeout<NominatimItem[]>(
      `https://nominatim.openstreetmap.org/search?${params.toString()}`
    );
    return data
      .map(formatNominatimResult)
      .filter((item): item is PlaceSearchResult => item !== null);
  } catch {
    return [];
  }
}

export async function reverseGeocodeCoords(
  lat: number,
  lng: number
): Promise<string> {
  const fallback = `Titik Peta (${lat.toFixed(5)}, ${lng.toFixed(5)})`;

  try {
    const data = await fetchJsonWithTimeout<NominatimItem>(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
        String(lat)
      )}&lon=${encodeURIComponent(String(lng))}&accept-language=id`
    );
    const addr = data.address;
    if (addr) {
      const compact = [
        addr.road,
        addr.suburb || addr.village,
        addr.city_district,
        addr.city || addr.town || addr.county,
      ]
        .filter(Boolean)
        .join(', ');
      if (compact) {
        return compact;
      }
    }
    if (data.display_name) {
      return data.display_name
        .split(',')
        .slice(0, 3)
        .map((part) => part.trim())
        .filter(Boolean)
        .join(', ');
    }
  } catch {
    // Fallback to Photon reverse below
  }

  try {
    const data = await fetchJsonWithTimeout<{ features?: PhotonFeature[] }>(
      `https://photon.komoot.io/reverse?lat=${encodeURIComponent(
        String(lat)
      )}&lon=${encodeURIComponent(String(lng))}`
    );
    const first = data.features?.[0];
    const formatted = first ? formatPhotonResult(first, 0) : null;
    if (formatted?.fullAddress) {
      return formatted.fullAddress;
    }
  } catch {
    // Use coordinate fallback
  }

  return fallback;
}

export function buildGoogleMapsPinUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lng.toFixed(6)}`;
}

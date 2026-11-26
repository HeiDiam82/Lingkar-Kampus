import { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { buildLeafletMapHtml } from '@/constants/mapHtml';
import type { LeafletMapViewProps } from './LeafletMapView';

export function LeafletMapView({
  initialLat,
  initialLng,
  targetCoords,
  onSelectLocation,
}: LeafletMapViewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const onSelectRef = useRef(onSelectLocation);
  onSelectRef.current = onSelectLocation;

  const html = useMemo(
    () => buildLeafletMapHtml(initialLat, initialLng),
    // Keep initial HTML stable so moving the marker does not reload the iframe
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      try {
        const data =
          typeof event.data === 'string'
            ? (JSON.parse(event.data) as {
                type?: string;
                lat?: unknown;
                lng?: unknown;
              })
            : (event.data as {
                type?: string;
                lat?: unknown;
                lng?: unknown;
              });
        if (
          data?.type === 'select' &&
          typeof data.lat === 'number' &&
          typeof data.lng === 'number'
        ) {
          onSelectRef.current(data.lat, data.lng);
        }
      } catch {
        // Ignore malformed messages
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    if (!targetCoords) {
      return;
    }
    iframeRef.current?.contentWindow?.postMessage(
      {
        type: 'moveTo',
        lat: targetCoords.lat,
        lng: targetCoords.lng,
        zoom: 17,
      },
      '*'
    );
  }, [targetCoords]);

  return (
    <View style={styles.container}>
      <iframe
        ref={iframeRef}
        title="Peta Pemilih Lokasi"
        srcDoc={html}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E2E8F0',
  },
});

import { useEffect, useMemo, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { buildLeafletMapHtml } from '@/constants/mapHtml';

export interface TargetCoords {
  lat: number;
  lng: number;
  seq: number;
}

export interface LeafletMapViewProps {
  initialLat: number;
  initialLng: number;
  targetCoords: TargetCoords | null;
  onSelectLocation: (lat: number, lng: number) => void;
}

export function LeafletMapView({
  initialLat,
  initialLng,
  targetCoords,
  onSelectLocation,
}: LeafletMapViewProps) {
  const webViewRef = useRef<WebView<{}>>(null);

  const html = useMemo(
    () => buildLeafletMapHtml(initialLat, initialLng),
    // Keep initial HTML stable so moving the marker does not reload the WebView
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (!targetCoords) {
      return;
    }
    webViewRef.current?.injectJavaScript(
      `window.moveMapTo(${targetCoords.lat}, ${targetCoords.lng}, 17); true;`
    );
  }, [targetCoords]);

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const parsed = JSON.parse(event.nativeEvent.data) as {
        type?: string;
        lat?: unknown;
        lng?: unknown;
      };
      if (
        parsed.type === 'select' &&
        typeof parsed.lat === 'number' &&
        typeof parsed.lng === 'number'
      ) {
        onSelectLocation(parsed.lat, parsed.lng);
      }
    } catch {
      // Ignore malformed messages
    }
  };

  return (
    <WebView<{}>
      ref={webViewRef}
      source={{ html }}
      originWhitelist={['*']}
      javaScriptEnabled
      domStorageEnabled
      style={styles.map}
      onMessage={handleMessage}
    />
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    backgroundColor: '#E2E8F0',
  },
});

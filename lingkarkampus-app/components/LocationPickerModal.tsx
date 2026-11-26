import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Colors } from '@/constants/colors';
import {
  DEFAULT_MAP_CENTER,
  type PlaceSearchResult,
  reverseGeocodeCoords,
  searchPlaces,
} from '@/constants/location';
import { LeafletMapView, type TargetCoords } from './LeafletMapView';

export interface SelectedLocationResult {
  address: string;
  lat: number;
  lng: number;
}

interface LocationPickerModalProps {
  visible: boolean;
  title?: string;
  initialLat?: number | null;
  initialLng?: number | null;
  initialAddress?: string;
  onClose: () => void;
  onConfirm: (result: SelectedLocationResult) => void;
}

function LocationPickerContent({
  title,
  initialLat,
  initialLng,
  initialAddress,
  onClose,
  onConfirm,
}: Omit<LocationPickerModalProps, 'visible'>) {
  const startLat =
    typeof initialLat === 'number' && Number.isFinite(initialLat)
      ? initialLat
      : DEFAULT_MAP_CENTER.lat;
  const startLng =
    typeof initialLng === 'number' && Number.isFinite(initialLng)
      ? initialLng
      : DEFAULT_MAP_CENTER.lng;

  const [selectedCoords, setSelectedCoords] = useState({
    lat: startLat,
    lng: startLng,
  });
  const [targetCoords, setTargetCoords] = useState<TargetCoords | null>(null);
  const [addressText, setAddressText] = useState(initialAddress?.trim() || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<PlaceSearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [resolvingAddress, setResolvingAddress] = useState(false);
  const [locatingGps, setLocatingGps] = useState(false);

  const seqRef = useRef(0);
  const reverseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const movePinTo = useCallback((lat: number, lng: number) => {
    seqRef.current += 1;
    setTargetCoords({ lat, lng, seq: seqRef.current });
  }, []);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearching(false);
      return;
    }

    let cancelled = false;
    setSearching(true);

    const timer = setTimeout(() => {
      void searchPlaces(trimmed, selectedCoords)
        .then((items) => {
          if (!cancelled) {
            setResults(items);
          }
        })
        .finally(() => {
          if (!cancelled) {
            setSearching(false);
          }
        });
    }, 450);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  useEffect(() => {
    return () => {
      if (reverseTimerRef.current) {
        clearTimeout(reverseTimerRef.current);
      }
    };
  }, []);

  const handleSelectSearchResult = (item: PlaceSearchResult) => {
    setSelectedCoords({ lat: item.lat, lng: item.lng });
    setAddressText(item.fullAddress);
    setResults([]);
    setSearchQuery('');
    movePinTo(item.lat, item.lng);
  };

  const handleMapSelect = useCallback((lat: number, lng: number) => {
    setSelectedCoords({ lat, lng });
    setResults([]);

    if (reverseTimerRef.current) {
      clearTimeout(reverseTimerRef.current);
    }

    setResolvingAddress(true);
    reverseTimerRef.current = setTimeout(() => {
      void reverseGeocodeCoords(lat, lng)
        .then((resolved) => {
          setAddressText(resolved);
        })
        .finally(() => {
          setResolvingAddress(false);
        });
    }, 350);
  }, []);

  const handleUseCurrentGps = async () => {
    setLocatingGps(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Izin Lokasi Ditolak',
          'Aktifkan izin lokasi di pengaturan perangkat untuk mengambil titik GPS saat ini.'
        );
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = position.coords;
      setSelectedCoords({ lat: latitude, lng: longitude });
      movePinTo(latitude, longitude);
      setResults([]);

      setResolvingAddress(true);
      const resolved = await reverseGeocodeCoords(latitude, longitude);
      setAddressText(resolved);
    } catch {
      Alert.alert(
        'Gagal Mengambil Lokasi',
        'Pastikan GPS aktif atau pilih titik lokasi secara manual di peta.'
      );
    } finally {
      setLocatingGps(false);
      setResolvingAddress(false);
    }
  };

  const handleConfirm = () => {
    const finalAddress =
      addressText.trim() ||
      `Titik Peta (${selectedCoords.lat.toFixed(5)}, ${selectedCoords.lng.toFixed(5)})`;

    onConfirm({
      address: finalAddress,
      lat: selectedCoords.lat,
      lng: selectedCoords.lng,
    });
    onClose();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title || 'Pilih Titik Area Kos'}</Text>
        <Pressable onPress={onClose} hitSlop={10} accessibilityLabel="Tutup peta">
          <Ionicons name="close" size={24} color={Colors.textPrimary} />
        </Pressable>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Cari jalan, kampus, atau area kos..."
            placeholderTextColor={Colors.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
            autoCorrect={false}
          />
          {searching ? (
            <ActivityIndicator size="small" color={Colors.primary} />
          ) : searchQuery.length > 0 ? (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
            </Pressable>
          ) : null}
        </View>

        {results.length > 0 ? (
          <ScrollView
            style={styles.resultsDropdown}
            keyboardShouldPersistTaps="handled"
          >
            {results.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => handleSelectSearchResult(item)}
                style={({ pressed }) => [
                  styles.resultItem,
                  pressed && styles.resultItemPressed,
                ]}
              >
                <Ionicons
                  name="location-outline"
                  size={18}
                  color={Colors.primary}
                />
                <View style={styles.resultTextWrap}>
                  <Text style={styles.resultTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.resultSubtitle} numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        ) : null}
      </View>

      <View style={styles.mapWrapper}>
        <LeafletMapView
          initialLat={startLat}
          initialLng={startLng}
          targetCoords={targetCoords}
          onSelectLocation={handleMapSelect}
        />

        <Pressable
          onPress={() => void handleUseCurrentGps()}
          disabled={locatingGps}
          style={({ pressed }) => [
            styles.gpsButton,
            pressed && styles.buttonPressed,
          ]}
        >
          {locatingGps ? (
            <ActivityIndicator size="small" color={Colors.primary} />
          ) : (
            <Ionicons name="locate" size={18} color={Colors.primary} />
          )}
          <Text style={styles.gpsButtonText}>
            {locatingGps ? 'Mencari GPS...' : 'Lokasi Saya'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.bottomSheet}>
        <View style={styles.coordHeader}>
          <Text style={styles.coordBadge}>
            {selectedCoords.lat.toFixed(5)}, {selectedCoords.lng.toFixed(5)}
          </Text>
          {resolvingAddress ? (
            <View style={styles.resolvingRow}>
              <ActivityIndicator size="small" color={Colors.primary} />
              <Text style={styles.resolvingText}>Mengambil alamat...</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.addressLabel}>Nama Area / Alamat Terpilih</Text>
        <TextInput
          value={addressText}
          onChangeText={setAddressText}
          placeholder="Contoh: Kos Melati, Jl. Banjarsari No. 10"
          placeholderTextColor={Colors.textMuted}
          style={styles.addressInput}
        />

        <Pressable
          onPress={handleConfirm}
          style={({ pressed }) => [
            styles.confirmButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
          <Text style={styles.confirmButtonText}>Simpan Titik Lokasi</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

export function LocationPickerModal({
  visible,
  ...props
}: LocationPickerModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={props.onClose}
    >
      {visible ? <LocationPickerContent {...props} /> : null}
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 52 : 16,
    paddingBottom: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  searchSection: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    zIndex: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
  resultsDropdown: {
    maxHeight: 200,
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  resultItemPressed: {
    backgroundColor: Colors.primarySoft,
  },
  resultTextWrap: {
    flex: 1,
    gap: 2,
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  resultSubtitle: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  mapWrapper: {
    flex: 1,
    position: 'relative',
  },
  gpsButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 4,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
  },
  gpsButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  bottomSheet: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 8,
  },
  coordHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  coordBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  resolvingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resolvingText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  addressLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  addressInput: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 4,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});

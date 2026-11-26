import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import {
  buildWhatsAppUrl,
  fetchJasaTeknisById,
  openExternalUrl,
} from '@/constants/api';
import {
  getCategoryImage,
  resolveServiceImageSource,
} from '@/constants/categoryImages';
import { Colors } from '@/constants/colors';
import type { JasaTeknis } from '@/constants/types';

export default function DetailJasaTeknisScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const itemId = Array.isArray(id) ? id[0] : id;

  const [item, setItem] = useState<JasaTeknis | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [useFallbackImage, setUseFallbackImage] = useState(false);

  const loadDetail = useCallback(async () => {
    if (!itemId) {
      setErrorMessage('ID jasa teknis tidak ditemukan.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setUseFallbackImage(false);

    try {
      const data = await fetchJasaTeknisById(itemId);
      setItem(data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Gagal memuat detail jasa teknis.'
      );
    } finally {
      setLoading(false);
    }
  }, [itemId]);

  useEffect(() => {
    void loadDetail();
  }, [loadDetail]);

  if (loading) {
    return <LoadingState message="Memuat detail layanan..." />;
  }

  if (errorMessage || !item) {
    return (
      <ErrorState
        message={errorMessage || 'Data jasa teknis tidak ditemukan.'}
        onRetry={() => void loadDetail()}
      />
    );
  }

  const handleOpenWhatsApp = () => {
    const message = `Halo ${item.nama_tempat}, saya mahasiswa yang menemukan informasi layanan Anda dari aplikasi LingkarKampus. Saya ingin bertanya mengenai layanan yang tersedia.`;
    const url = buildWhatsAppUrl(item.no_wa, message);
    void openExternalUrl(url, 'WhatsApp Tidak Dapat Dibuka');
  };

  const handleOpenMaps = () => {
    void openExternalUrl(item.maps_url, 'Google Maps Tidak Dapat Dibuka');
  };

  const fallbackSource = getCategoryImage(item.kategori);
  const heroSource = useFallbackImage
    ? fallbackSource
    : resolveServiceImageSource(item.foto_url, item.kategori);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.heroContainer}>
        <Image
          source={heroSource}
          placeholder={fallbackSource}
          contentFit="cover"
          transition={250}
          onError={() => setUseFallbackImage(true)}
          style={styles.heroImage}
        />
        <View style={styles.heroScrim} />
      </View>

      <View style={styles.body}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.kategori}</Text>
        </View>

        <Text style={styles.title}>{item.nama_tempat}</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={20} color={Colors.primary} />
            <View style={styles.infoTextBlock}>
              <Text style={styles.infoLabel}>Jam Operasional</Text>
              <Text style={styles.infoValue}>{item.jam_buka}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons name="pricetag-outline" size={20} color={Colors.primary} />
            <View style={styles.infoTextBlock}>
              <Text style={styles.infoLabel}>Estimasi Harga</Text>
              <Text style={styles.infoPrice}>{item.estimasi_harga}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color={Colors.primary} />
            <View style={styles.infoTextBlock}>
              <Text style={styles.infoLabel}>Alamat Lengkap</Text>
              <Text style={styles.infoValue}>{item.alamat}</Text>
            </View>
          </View>
        </View>

        <View style={styles.descriptionCard}>
          <Text style={styles.sectionTitle}>Deskripsi Layanan</Text>
          <Text style={styles.descriptionText}>{item.deskripsi}</Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={handleOpenWhatsApp}
            style={({ pressed }) => [
              styles.actionButton,
              styles.whatsappButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="logo-whatsapp" size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Hubungi via WhatsApp</Text>
          </Pressable>

          <Pressable
            onPress={handleOpenMaps}
            style={({ pressed }) => [
              styles.actionButton,
              styles.mapsButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="map-outline" size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Buka di Google Maps</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    paddingBottom: 32,
  },
  heroContainer: {
    width: '100%',
    height: 250,
    position: 'relative',
    backgroundColor: Colors.badgeNeutralBg,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.14)',
  },
  body: {
    marginTop: -18,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    backgroundColor: Colors.background,
    padding: 16,
    gap: 14,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    lineHeight: 28,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoTextBlock: {
    flex: 1,
    gap: 2,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  infoValue: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 21,
  },
  infoPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  descriptionCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
  },
  actions: {
    gap: 10,
    marginTop: 4,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 14,
    borderRadius: 14,
  },
  whatsappButton: {
    backgroundColor: Colors.whatsapp,
  },
  mapsButton: {
    backgroundColor: Colors.maps,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});

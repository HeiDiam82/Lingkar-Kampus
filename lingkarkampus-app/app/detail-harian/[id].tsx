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
  fetchKebutuhanHarianById,
  openExternalUrl,
} from '@/constants/api';
import {
  getCategoryImage,
  resolveServiceImageSource,
} from '@/constants/categoryImages';
import { Colors } from '@/constants/colors';
import { buildGoogleMapsPinUrl } from '@/constants/location';
import { loadUserProfile } from '@/constants/profile';
import type { KebutuhanHarian } from '@/constants/types';

export default function DetailKebutuhanHarianScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const itemId = Array.isArray(id) ? id[0] : id;

  const [item, setItem] = useState<KebutuhanHarian | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [useFallbackImage, setUseFallbackImage] = useState(false);

  const loadDetail = useCallback(async () => {
    if (!itemId) {
      setErrorMessage('ID kebutuhan harian tidak ditemukan.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setUseFallbackImage(false);

    try {
      const data = await fetchKebutuhanHarianById(itemId);
      setItem(data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Gagal memuat detail kebutuhan harian.'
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
        message={errorMessage || 'Data kebutuhan harian tidak ditemukan.'}
        onRetry={() => void loadDetail()}
      />
    );
  }

  const handleOpenWhatsApp = async () => {
    const userProfile = await loadUserProfile();
    const lines = [
      `Halo ${item.nama_tempat}, saya anak kos yang melihat informasi layanan Anda di aplikasi LingkarKampus. Saya ingin memesan / menanyakan layanan.`,
    ];

    if (userProfile.kosLat !== null && userProfile.kosLng !== null) {
      const pinUrl = buildGoogleMapsPinUrl(
        userProfile.kosLat,
        userProfile.kosLng
      );
      lines.push('');
      lines.push(`Lokasi Kos Saya: ${userProfile.areaKos}`);
      lines.push(`Titik Google Maps: ${pinUrl}`);
    }

    const url = buildWhatsAppUrl(item.no_wa, lines.join('\n'));
    void openExternalUrl(url, 'WhatsApp Tidak Dapat Dibuka');
  };

  const handleOpenMaps = () => {
    void openExternalUrl(item.maps_url, 'Google Maps Tidak Dapat Dibuka');
  };

  const deliveryInfo = item.antar_jemput
    ? item.ketentuan_antar_jemput || 'Layanan antar-jemput tersedia.'
    : item.ketentuan_antar_jemput || 'Tidak melayani antar-jemput (datang langsung ke lokasi).';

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
        <View style={styles.badgeRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.kategori}</Text>
          </View>

          <View
            style={[
              styles.deliveryBadge,
              item.antar_jemput ? styles.deliveryYes : styles.deliveryNo,
            ]}
          >
            <Ionicons
              name={item.antar_jemput ? 'bicycle-outline' : 'storefront-outline'}
              size={14}
              color={
                item.antar_jemput
                  ? Colors.badgeSuccessText
                  : Colors.badgeNeutralText
              }
            />
            <Text
              style={[
                styles.deliveryText,
                item.antar_jemput
                  ? styles.deliveryTextYes
                  : styles.deliveryTextNo,
              ]}
            >
              {item.antar_jemput ? 'Antar-Jemput Tersedia' : 'Datang ke Lokasi'}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>{item.nama_tempat}</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="cash-outline" size={20} color={Colors.primary} />
            <View style={styles.infoTextBlock}>
              <Text style={styles.infoLabel}>Tarif Dasar</Text>
              <Text style={styles.infoPrice}>{item.tarif_dasar}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons name="bicycle-outline" size={20} color={Colors.primary} />
            <View style={styles.infoTextBlock}>
              <Text style={styles.infoLabel}>Ketentuan Antar-Jemput</Text>
              <Text style={styles.infoValue}>{deliveryInfo}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={20} color={Colors.primary} />
            <View style={styles.infoTextBlock}>
              <Text style={styles.infoLabel}>Jam Operasional</Text>
              <Text style={styles.infoValue}>{item.jam_operasional}</Text>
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
            onPress={() => void handleOpenWhatsApp()}
            style={({ pressed }) => [
              styles.actionButton,
              styles.whatsappButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="logo-whatsapp" size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Pesan / Chat WhatsApp</Text>
          </Pressable>

          <Pressable
            onPress={handleOpenMaps}
            style={({ pressed }) => [
              styles.actionButton,
              styles.mapsButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="navigate-outline" size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Rute Google Maps</Text>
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
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  categoryBadge: {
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
  deliveryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  deliveryYes: {
    backgroundColor: Colors.badgeSuccessBg,
  },
  deliveryNo: {
    backgroundColor: Colors.badgeNeutralBg,
  },
  deliveryText: {
    fontSize: 13,
    fontWeight: '600',
  },
  deliveryTextYes: {
    color: Colors.badgeSuccessText,
  },
  deliveryTextNo: {
    color: Colors.badgeNeutralText,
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

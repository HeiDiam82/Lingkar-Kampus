import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { CardItem } from '@/components/CardItem';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { SearchFilterBar } from '@/components/SearchFilterBar';
import { fetchKebutuhanHarian } from '@/constants/api';
import { HERO_BANNER_IMAGES } from '@/constants/categoryImages';
import { Colors } from '@/constants/colors';
import type { KebutuhanHarian } from '@/constants/types';

const KATEGORI_LIST = [
  'Semua',
  'Laundry Kiloan',
  'Agen Galon & Gas LPG',
  'Bengkel/Tambal Ban',
  'Katering Harian',
] as const;

export default function KebutuhanHarianListScreen() {
  const [items, setItems] = useState<KebutuhanHarian[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [deliveryOnly, setDeliveryOnly] = useState(false);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setErrorMessage(null);

    try {
      const data = await fetchKebutuhanHarian();
      setItems(data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Gagal memuat data kebutuhan harian.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const filteredItems = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' ||
        item.kategori.toLowerCase() === selectedCategory.toLowerCase();
      const matchesDelivery = !deliveryOnly || item.antar_jemput;
      const matchesSearch =
        !keyword ||
        item.nama_tempat.toLowerCase().includes(keyword) ||
        item.kategori.toLowerCase().includes(keyword) ||
        item.alamat.toLowerCase().includes(keyword) ||
        item.deskripsi.toLowerCase().includes(keyword);
      return matchesCategory && matchesDelivery && matchesSearch;
    });
  }, [items, searchQuery, selectedCategory, deliveryOnly]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setDeliveryOnly(false);
  };

  if (loading && items.length === 0) {
    return <LoadingState message="Memuat kebutuhan harian kos..." />;
  }

  if (errorMessage && items.length === 0) {
    return <ErrorState message={errorMessage} onRetry={() => void loadData()} />;
  }

  return (
    <View style={styles.container}>
      <SearchFilterBar
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        placeholder="Cari laundry, galon, bengkel, katering..."
        categories={KATEGORI_LIST}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        showDeliveryToggle
        deliveryOnly={deliveryOnly}
        onToggleDeliveryOnly={() => setDeliveryOnly((prev) => !prev)}
      />

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={
          filteredItems.length === 0 ? styles.emptyListContent : styles.listContent
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => void loadData(true)}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
        ListHeaderComponent={
          <View style={styles.heroBanner}>
            <Image
              source={HERO_BANNER_IMAGES.kebutuhanHarian}
              contentFit="cover"
              style={styles.heroImage}
            />
            <View style={styles.heroOverlay} />
            <View style={styles.heroContent}>
              <View style={styles.locationPill}>
                <Ionicons name="location" size={12} color="#FFFFFF" />
                <Text style={styles.locationPillText}>
                  UNDIP Tembalang, Semarang
                </Text>
              </View>
              <Text style={styles.heroTitle}>Kebutuhan Harian Anak Kos</Text>
              <Text style={styles.heroSubtitle}>
                {filteredItems.length} layanan laundry, galon, bengkel & katering
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="Layanan Tidak Ditemukan"
            subtitle="Coba ubah kata kunci pencarian, kategori, atau matikan filter antar-jemput."
            onReset={
              searchQuery || selectedCategory !== 'Semua' || deliveryOnly
                ? handleResetFilters
                : undefined
            }
          />
        }
        renderItem={({ item }) => (
          <CardItem
            title={item.nama_tempat}
            category={item.kategori}
            imageUrl={item.foto_url}
            primaryIcon="time-outline"
            primaryText={item.jam_operasional}
            secondaryIcon="cash-outline"
            secondaryText={item.tarif_dasar}
            antarJemput={item.antar_jemput}
            onPress={() =>
              router.push({
                pathname: '/detail-harian/[id]',
                params: { id: String(item.id) },
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingTop: 14,
    paddingBottom: 20,
  },
  emptyListContent: {
    flexGrow: 1,
    paddingTop: 14,
  },
  heroBanner: {
    marginHorizontal: 16,
    marginBottom: 14,
    height: 126,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#1E293B',
  },
  heroImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
  },
  heroContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 14,
    gap: 4,
  },
  locationPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(22, 163, 74, 0.9)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 2,
  },
  locationPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  heroSubtitle: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '500',
  },
});

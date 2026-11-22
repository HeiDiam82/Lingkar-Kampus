import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { CardItem } from '@/components/CardItem';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { SearchFilterBar } from '@/components/SearchFilterBar';
import { fetchJasaTeknis } from '@/constants/api';
import { Colors } from '@/constants/colors';
import type { JasaTeknis } from '@/constants/types';

const KATEGORI_LIST = [
  'Semua',
  'Servis Laptop/HP',
  'Fotokopi/Print 24 Jam',
  'Toko Alat Tulis',
] as const;

export default function JasaTeknisListScreen() {
  const [items, setItems] = useState<JasaTeknis[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setErrorMessage(null);

    try {
      const data = await fetchJasaTeknis();
      setItems(data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Gagal memuat data jasa teknis.'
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
      const matchesSearch =
        !keyword ||
        item.nama_tempat.toLowerCase().includes(keyword) ||
        item.kategori.toLowerCase().includes(keyword) ||
        item.alamat.toLowerCase().includes(keyword) ||
        item.deskripsi.toLowerCase().includes(keyword);
      return matchesCategory && matchesSearch;
    });
  }, [items, searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
  };

  if (loading && items.length === 0) {
    return <LoadingState message="Memuat daftar jasa teknis..." />;
  }

  if (errorMessage && items.length === 0) {
    return <ErrorState message={errorMessage} onRetry={() => void loadData()} />;
  }

  return (
    <View style={styles.container}>
      <SearchFilterBar
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        placeholder="Cari servis laptop, print 24 jam, ATK..."
        categories={KATEGORI_LIST}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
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
        ListEmptyComponent={
          <EmptyState
            title="Layanan Tidak Ditemukan"
            subtitle="Coba ubah kata kunci pencarian atau pilih kategori lain."
            onReset={
              searchQuery || selectedCategory !== 'Semua'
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
            primaryText={item.jam_buka}
            secondaryIcon="pricetag-outline"
            secondaryText={item.estimasi_harga}
            onPress={() =>
              router.push({
                pathname: '/detail-teknis/[id]',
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
  },
});

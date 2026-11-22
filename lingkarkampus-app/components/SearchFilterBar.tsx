import { Ionicons } from '@expo/vector-icons';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Colors } from '@/constants/colors';

interface SearchFilterBarProps {
  searchQuery: string;
  onChangeSearch: (text: string) => void;
  placeholder?: string;
  categories: readonly string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  showDeliveryToggle?: boolean;
  deliveryOnly?: boolean;
  onToggleDeliveryOnly?: () => void;
}

export function SearchFilterBar({
  searchQuery,
  onChangeSearch,
  placeholder = 'Cari nama tempat atau alamat...',
  categories,
  selectedCategory,
  onSelectCategory,
  showDeliveryToggle = false,
  deliveryOnly = false,
  onToggleDeliveryOnly,
}: SearchFilterBarProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
        <TextInput
          value={searchQuery}
          onChangeText={onChangeSearch}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
          returnKeyType="search"
          autoCorrect={false}
        />
        {searchQuery.length > 0 ? (
          <Pressable
            onPress={() => onChangeSearch('')}
            hitSlop={8}
            accessibilityLabel="Hapus pencarian"
          >
            <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsContainer}
      >
        {showDeliveryToggle && onToggleDeliveryOnly ? (
          <Pressable
            onPress={onToggleDeliveryOnly}
            style={[
              styles.chip,
              deliveryOnly ? styles.deliveryChipActive : styles.chipInactive,
            ]}
          >
            <Ionicons
              name="bicycle-outline"
              size={14}
              color={deliveryOnly ? '#FFFFFF' : Colors.badgeSuccessText}
            />
            <Text
              style={[
                styles.chipText,
                deliveryOnly ? styles.chipTextActive : styles.deliveryChipText,
              ]}
            >
              Antar-Jemput
            </Text>
          </Pressable>
        ) : null}

        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <Pressable
              key={category}
              onPress={() => onSelectCategory(category)}
              style={[
                styles.chip,
                isActive ? styles.chipActive : styles.chipInactive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  isActive ? styles.chipTextActive : styles.chipTextInactive,
                ]}
              >
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.surface,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: Colors.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
  chipsContainer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipInactive: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  deliveryChipActive: {
    backgroundColor: Colors.whatsapp,
    borderColor: Colors.whatsapp,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  chipTextInactive: {
    color: Colors.textSecondary,
  },
  deliveryChipText: {
    color: Colors.badgeSuccessText,
  },
});

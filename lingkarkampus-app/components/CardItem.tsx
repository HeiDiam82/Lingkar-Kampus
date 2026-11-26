import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  getCategoryImage,
  resolveServiceImageSource,
} from '@/constants/categoryImages';
import { Colors } from '@/constants/colors';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

interface CardItemProps {
  title: string;
  category: string;
  imageUrl: string;
  primaryIcon: IoniconName;
  primaryText: string;
  secondaryIcon: IoniconName;
  secondaryText: string;
  antarJemput?: boolean;
  onPress: () => void;
}

export function CardItem({
  title,
  category,
  imageUrl,
  primaryIcon,
  primaryText,
  secondaryIcon,
  secondaryText,
  antarJemput,
  onPress,
}: CardItemProps) {
  const [useFallback, setUseFallback] = useState(false);
  const fallbackSource = getCategoryImage(category);
  const imageSource = useFallback
    ? fallbackSource
    : resolveServiceImageSource(imageUrl, category);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={imageSource}
          placeholder={fallbackSource}
          contentFit="cover"
          transition={220}
          onError={() => setUseFallback(true)}
          style={styles.image}
        />
        <View style={styles.imageScrim} />

        {typeof antarJemput === 'boolean' ? (
          <View
            style={[
              styles.deliveryBadgeOverlay,
              antarJemput ? styles.deliveryYes : styles.deliveryNo,
            ]}
          >
            <Ionicons
              name={antarJemput ? 'bicycle-outline' : 'storefront-outline'}
              size={12}
              color={
                antarJemput ? Colors.badgeSuccessText : Colors.badgeNeutralText
              }
            />
            <Text
              style={[
                styles.deliveryText,
                antarJemput ? styles.deliveryTextYes : styles.deliveryTextNo,
              ]}
            >
              {antarJemput ? 'Antar-Jemput' : 'Datang ke Lokasi'}
            </Text>
          </View>
        ) : null}

        <View style={styles.categoryBadgeOverlay}>
          <Text style={styles.categoryText}>{category}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>

        <View style={styles.metaRow}>
          <Ionicons name={primaryIcon} size={15} color={Colors.textMuted} />
          <Text style={styles.metaText} numberOfLines={1}>
            {primaryText}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <Ionicons name={secondaryIcon} size={15} color={Colors.primary} />
          <Text style={styles.priceText} numberOfLines={1}>
            {secondaryText}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  imageContainer: {
    width: '100%',
    height: 172,
    position: 'relative',
    backgroundColor: Colors.badgeNeutralBg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.16)',
  },
  categoryBadgeOverlay: {
    position: 'absolute',
    left: 12,
    bottom: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  deliveryBadgeOverlay: {
    position: 'absolute',
    right: 12,
    top: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  deliveryYes: {
    backgroundColor: 'rgba(220, 252, 231, 0.96)',
  },
  deliveryNo: {
    backgroundColor: 'rgba(241, 245, 249, 0.95)',
  },
  deliveryText: {
    fontSize: 11,
    fontWeight: '700',
  },
  deliveryTextYes: {
    color: Colors.badgeSuccessText,
  },
  deliveryTextNo: {
    color: Colors.badgeNeutralText,
  },
  content: {
    padding: 14,
    gap: 7,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  metaText: {
    flex: 1,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  priceText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
});

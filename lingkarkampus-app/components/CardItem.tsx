import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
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
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <View style={styles.badgeRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>

          {typeof antarJemput === 'boolean' ? (
            <View
              style={[
                styles.deliveryBadge,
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
        </View>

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
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: '100%',
    height: 156,
    backgroundColor: Colors.badgeNeutralBg,
  },
  content: {
    padding: 14,
    gap: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  categoryBadge: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  deliveryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  deliveryYes: {
    backgroundColor: Colors.badgeSuccessBg,
  },
  deliveryNo: {
    backgroundColor: Colors.badgeNeutralBg,
  },
  deliveryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  deliveryTextYes: {
    color: Colors.badgeSuccessText,
  },
  deliveryTextNo: {
    color: Colors.badgeNeutralText,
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

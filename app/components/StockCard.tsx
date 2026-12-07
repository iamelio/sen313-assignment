import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Investment } from '../data';
import { colors, radii, shadows, sizes, spacing, typography } from '../theme';

type Props = {
  item: Investment;
  onPress?: () => void;
  // Task 3: the card floats with a platform-specific shadow unless this is false.
  elevated?: boolean;
};

// One card in a sideways-scrolling row: picture, name, green badge, returns.
export default function StockCard({ item, onPress, elevated = true }: Props) {
  return (
    <Pressable style={[styles.card, elevated && shadows.card]} onPress={onPress}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.nameRow}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <View style={styles.badge}>
          <MaterialCommunityIcons name="chevron-double-up" size={sizes.icon.xs} color={colors.positive} />
          <Text style={styles.badgeText}>{item.change}</Text>
        </View>
      </View>

      <Text style={styles.returns}>
        <Text style={styles.returnsBold}>{item.returns}</Text> returns in {item.period}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: sizes.stockCard.width,
    padding: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface, // Android needs a background for elevation to draw a shadow
    borderRadius: radii.lg,
  },
  image: {
    width: '100%',
    height: sizes.stockCard.imageHeight,
    borderRadius: radii.sm,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.xs, // long names never touch the badge
    marginTop: spacing.sm,
  },
  name: {
    ...typography.title,
    flexShrink: 1, // a long name gives up width (ends in ...) before the badge does
    color: colors.text,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    backgroundColor: colors.badge,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xxs,
  },
  badgeText: {
    ...typography.caption,
    color: colors.positive,
  },
  returns: {
    ...typography.small,
    marginTop: spacing.xs,
    color: colors.text,
  },
  returnsBold: {
    fontFamily: typography.smallStrong.fontFamily,
  },
});

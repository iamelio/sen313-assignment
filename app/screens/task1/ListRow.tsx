import { MaterialCommunityIcons } from '@expo/vector-icons';
import { memo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import type { Investment } from '../../data';
import { colors, radii, sizes, spacing, typography } from '../../theme';

type Props = {
  item: Investment;
};

// One row in the 1,000-item list. Every row is exactly sizes.listRow tall,
// which lets FlatList skip measuring rows (see getItemLayout).
// memo() stops a row from re-rendering when its item has not changed.
function ListRow({ item }: Props) {
  return (
    <View style={styles.row}>
      <Image source={item.image} style={styles.thumb} />
      <View style={styles.text}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.returns}>
          <Text style={styles.returnsBold}>{item.returns}</Text> returns in {item.period}
        </Text>
      </View>
      <View style={styles.badge}>
        <MaterialCommunityIcons name="chevron-double-up" size={sizes.icon.xs} color={colors.positive} />
        <Text style={styles.badgeText}>{item.change}</Text>
      </View>
    </View>
  );
}

export default memo(ListRow);

const styles = StyleSheet.create({
  row: {
    height: sizes.listRow,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.pill,
  },
  thumb: {
    width: sizes.listThumb,
    height: sizes.listThumb,
    borderRadius: radii.sm,
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
  },
  name: {
    ...typography.title,
    color: colors.text,
  },
  returns: {
    ...typography.small,
    color: colors.textMuted,
  },
  returnsBold: {
    fontFamily: typography.smallStrong.fontFamily,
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
});

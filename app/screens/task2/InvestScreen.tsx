import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SectionHeader from '../../components/SectionHeader';
import StockCard from '../../components/StockCard';
import { activeInvestments, stocks } from '../../data';
import { colors, radii, sizes, spacing, typography } from '../../theme';

type Props = {
  onOpenStory: () => void;
};

// Task 2, screen 1 (left screenshot).
// Layout, top to bottom, all done with flexbox:
//   header  -> fixed row with the alert icon (does not scroll)
//   body    -> ScrollView with flex: 1, so it takes every pixel the header
//              and the footer (TabBar, rendered by EnergyApp) leave over
export default function InvestScreen({ onOpenStory }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <MaterialCommunityIcons name="alert-decagram-outline" size={sizes.icon.xl} color={colors.text} />
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Row: text column on the left grows, plant picture sits at the bottom right */}
        <View style={styles.totalCard}>
          <View style={styles.totalText}>
            <View style={styles.increasePill}>
              <MaterialCommunityIcons name="chevron-double-up" size={sizes.icon.sm} color={colors.positive} />
              <Text style={styles.increaseText}>5.041% aggregated increase</Text>
            </View>
            <Text style={styles.totalLabel}>Total investment</Text>
            <Text style={styles.totalAmount}>$4,251.56</Text>
          </View>

          <Image source={require('../../../assets/images/money-plant.png')} style={styles.moneyPlant} />
        </View>

        <Image source={require('../../../assets/images/map.jpg')} style={styles.map} />

        <SectionHeader title="Available Stocks" onSeeAll={onOpenStory} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardRow}>
          {stocks.map((item) => (
            <StockCard key={item.id} item={item} onPress={onOpenStory} />
          ))}
        </ScrollView>

        <SectionHeader title="Active investments" onSeeAll={onOpenStory} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardRow}>
          {activeInvestments.map((item) => (
            <StockCard key={item.id} item={item} onPress={onOpenStory} />
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end', // pushes the icon to the right
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingBottom: spacing.xl,
  },
  totalCard: {
    flexDirection: 'row',
    height: sizes.totalCard.height,
    marginHorizontal: spacing.lg,
    paddingLeft: spacing.sm,
    paddingRight: spacing.xl,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  totalText: {
    flex: 1,
    paddingVertical: spacing.sm,
  },
  increasePill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start', // pill hugs its text instead of stretching
    gap: spacing.xxs,
    backgroundColor: colors.badgeStrong,
    borderRadius: radii.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  increaseText: {
    ...typography.caption,
    color: colors.positive,
  },
  totalLabel: {
    ...typography.labelLight,
    marginTop: spacing.sm,
    marginLeft: spacing.xs,
    color: colors.text,
  },
  totalAmount: {
    ...typography.amount,
    marginTop: spacing.xxs,
    marginLeft: spacing.xs,
    color: colors.text,
  },
  moneyPlant: {
    alignSelf: 'flex-end', // sits on the bottom edge of the card
    width: sizes.totalCard.plantWidth,
    height: sizes.totalCard.plantHeight,
  },
  map: {
    // A require()d image defaults to its own pixel width (686 here), which
    // beats alignSelf. 'auto' clears that so the stretch fills the column.
    width: 'auto',
    alignSelf: 'stretch',
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    height: sizes.mapHeight,
    borderRadius: radii.lg,
  },
  cardRow: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md, // room for the card shadows (Task 3)
    gap: spacing.sm,
  },
});

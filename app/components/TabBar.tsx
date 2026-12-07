import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, sizes, spacing, typography } from '../theme';

export type TabKey = 'home' | 'energy' | 'invest' | 'feed';

type MciName = ComponentProps<typeof MaterialCommunityIcons>['name'];

type Tab =
  | { key: TabKey; label: string; feather: ComponentProps<typeof Feather>['name'] }
  | { key: TabKey; label: string; icon: MciName; activeIcon: MciName };

const tabs: Tab[] = [
  { key: 'home', label: 'Home', icon: 'view-dashboard-variant-outline', activeIcon: 'view-dashboard-variant' },
  { key: 'energy', label: 'Energy', feather: 'zap' },
  { key: 'invest', label: 'Invest', icon: 'pine-tree-variant-outline', activeIcon: 'pine-tree-variant' },
  { key: 'feed', label: 'Feed', icon: 'newspaper-variant-outline', activeIcon: 'newspaper-variant' },
];

type Props = {
  activeTab: TabKey;
  onTabPress: (key: TabKey) => void;
};

// The fixed footer. Each tab is a column: indicator bar, icon, label.
// The indicator always takes up space and is only coloured on the active
// tab, so it sits above the icon without any absolute positioning.
export default function TabBar({ activeTab, onTabPress }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.xs }]}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;

        return (
          <Pressable key={tab.key} style={styles.tab} onPress={() => onTabPress(tab.key)}>
            <View style={[styles.indicator, isActive && styles.indicatorActive]} />

            {/* Same-height box for every icon, so the labels line up */}
            <View style={styles.iconBox}>
              {'feather' in tab ? (
                <Feather name={tab.feather} size={sizes.icon.lg} color={colors.text} />
              ) : (
                <MaterialCommunityIcons
                  name={isActive ? tab.activeIcon : tab.icon}
                  size={sizes.icon.xl}
                  color={colors.text}
                />
              )}
            </View>
            <Text style={styles.label}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', // tabs side by side
    backgroundColor: colors.background,
  },
  tab: {
    flex: 1, // each tab gets an equal share of the width
    alignItems: 'center',
    gap: spacing.xs,
  },
  indicator: {
    width: sizes.tabIndicator.width,
    height: sizes.tabIndicator.height,
    borderRadius: radii.xs,
    marginBottom: spacing.xs,
    backgroundColor: 'transparent',
  },
  iconBox: {
    height: sizes.icon.xl,
    justifyContent: 'center',
  },
  indicatorActive: {
    backgroundColor: colors.text,
  },
  label: {
    ...typography.label,
    color: colors.text,
  },
});

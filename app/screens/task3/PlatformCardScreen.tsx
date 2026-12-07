import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import StockCard from '../../components/StockCard';
import TaskHeader from '../../components/TaskHeader';
import { stocks } from '../../data';
import { colors, fontSizes, radii, shadows, spacing, typography } from '../../theme';

type Props = {
  onBack: () => void;
};

const platformName = Platform.select({ ios: 'iOS', android: 'Android', default: 'Web' });

// Task 3: StockCard with and without its platform shadow, on a light
// surface (where a shadow is easy to see) and on the app's dark background.
// Run on the iOS Simulator and the Android Emulator and compare.
export default function PlatformCardScreen({ onBack }: Props) {
  return (
    <View style={styles.screen}>
      <TaskHeader title="Task 3: Platform shadows" subtitle={`Running on ${platformName} ${Platform.Version ?? ''}`} onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.codeBox}>
          <Text style={styles.codeTitle}>Shadow style applied on {platformName}</Text>
          <Text style={styles.code}>{JSON.stringify(shadows.card, null, 2)}</Text>
        </View>

        <Text style={styles.sectionTitle}>On a light surface</Text>
        <View style={[styles.stage, styles.lightStage]}>
          <Labelled label="No shadow">
            <StockCard item={stocks[0]} elevated={false} />
          </Labelled>
          <Labelled label="Platform shadow" dark>
            <StockCard item={stocks[0]} />
          </Labelled>
        </View>

        <Text style={styles.sectionTitle}>On the app background</Text>
        <View style={[styles.stage, styles.darkStage]}>
          <Labelled label="No shadow" dark={false}>
            <StockCard item={stocks[1]} elevated={false} />
          </Labelled>
          <Labelled label="Platform shadow" dark={false}>
            <StockCard item={stocks[1]} />
          </Labelled>
        </View>
      </ScrollView>
    </View>
  );
}

function Labelled({ label, dark = true, children }: { label: string; dark?: boolean; children: ReactNode }) {
  return (
    <View style={styles.labelled}>
      <Text style={[styles.stageLabel, { color: dark ? colors.background : colors.textMuted }]}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    gap: spacing.md,
  },
  codeBox: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    gap: spacing.xs,
  },
  codeTitle: {
    ...typography.label,
    color: colors.text,
  },
  code: {
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }),
    fontSize: fontSizes.sm,
    color: colors.positive,
  },
  sectionTitle: {
    ...typography.body,
    marginTop: spacing.sm,
    color: colors.text,
  },
  stage: {
    flexDirection: 'row',
    flexWrap: 'wrap', // narrow phones put the second card underneath
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xl,
    borderRadius: radii.lg,
  },
  lightStage: {
    backgroundColor: colors.testSurface,
  },
  darkStage: {
    backgroundColor: colors.background,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.pill,
  },
  labelled: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  stageLabel: {
    ...typography.labelLight,
  },
});

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import TaskHeader from '../../components/TaskHeader';
import { colors, radii, spacing, typography } from '../../theme';

type Props = {
  onBack: () => void;
};

// Task 4: a preview of everything in theme.ts, drawn from the tokens themselves.
export default function TokensScreen({ onBack }: Props) {
  return (
    <View style={styles.screen}>
      <TaskHeader title="Task 4: Design tokens" subtitle="Everything below is read from app/theme.ts" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.section}>colors</Text>
        <View style={styles.swatches}>
          {Object.entries(colors).map(([name, value]) => (
            <View key={name} style={styles.swatch}>
              <View style={[styles.chip, { backgroundColor: value }]} />
              <Text style={styles.tokenName}>{name}</Text>
              <Text style={styles.tokenValue}>{value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>spacing</Text>
        {Object.entries(spacing).map(([name, value]) => (
          <View key={name} style={styles.scaleRow}>
            <Text style={[styles.tokenName, styles.scaleName]}>{name}</Text>
            <View style={[styles.bar, { width: value * 4 }]} />
            <Text style={styles.tokenValue}>{value}</Text>
          </View>
        ))}

        <Text style={styles.section}>radii</Text>
        <View style={styles.swatches}>
          {Object.entries(radii).map(([name, value]) => (
            <View key={name} style={styles.swatch}>
              <View style={[styles.radiusBox, { borderRadius: value }]} />
              <Text style={styles.tokenName}>{name}</Text>
              <Text style={styles.tokenValue}>{value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>typography</Text>
        {Object.entries(typography).map(([name, style]) => (
          <View key={name} style={styles.typeRow}>
            <Text style={[style, styles.typeSample]} numberOfLines={1}>
              {name === 'display' ? 'Aa' : 'Total investment'}
            </Text>
            <Text style={styles.tokenValue}>
              {name} · {style.fontSize}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  section: {
    ...typography.heading,
    marginTop: spacing.lg,
    color: colors.text,
  },
  swatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  swatch: {
    width: 100,
    gap: spacing.xxs,
  },
  chip: {
    height: 48,
    borderRadius: radii.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.textMuted,
  },
  radiusBox: {
    height: 48,
    backgroundColor: colors.surfaceRaised,
  },
  tokenName: {
    ...typography.label,
    color: colors.text,
  },
  tokenValue: {
    ...typography.caption,
    color: colors.textMuted,
  },
  scaleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  scaleName: {
    width: 48,
  },
  bar: {
    height: spacing.md,
    borderRadius: radii.xs,
    backgroundColor: colors.positive,
  },
  typeRow: {
    paddingVertical: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.pill,
  },
  typeSample: {
    color: colors.text,
  },
});

import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, sizes, spacing, typography } from '../theme';

export type TaskScreen = 'task1' | 'task2' | 'task3' | 'task4';

type Props = {
  onOpen: (screen: TaskScreen) => void;
};

const tasks: { key: TaskScreen; title: string; body: string }[] = [
  { key: 'task1', title: 'Task 1: List performance', body: '1,000 items in a ScrollView and in a FlatList' },
  { key: 'task2', title: 'Task 2: Flexbox layout', body: 'Midsemester screens: header, scrolling body, fixed footer' },
  { key: 'task3', title: 'Task 3: Platform styling', body: 'Card shadow on iOS vs elevation on Android' },
  { key: 'task4', title: 'Task 4: Design tokens', body: 'theme.ts and the components that use it' },
];

export default function MenuScreen({ onOpen }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.xl }]}
    >
      <Text style={styles.course}>BU-SEN313 Mobile Application Design</Text>
      <Text style={styles.title}>Assignment</Text>
      <Text style={styles.name}>David Coker Aizebioje · 24/0826</Text>

      <View style={styles.list}>
        {tasks.map((task) => (
          <Pressable key={task.key} style={styles.item} onPress={() => onOpen(task.key)}>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>{task.title}</Text>
              <Text style={styles.itemBody}>{task.body}</Text>
            </View>
            <Ionicons name="chevron-forward" size={sizes.icon.lg} color={colors.textMuted} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  course: {
    ...typography.labelLight,
    color: colors.positive,
  },
  title: {
    ...typography.display,
    color: colors.text,
  },
  name: {
    ...typography.label,
    color: colors.textMuted,
  },
  list: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
  },
  itemText: {
    flex: 1,
    gap: spacing.xs,
  },
  itemTitle: {
    ...typography.title,
    color: colors.text,
  },
  itemBody: {
    ...typography.small,
    color: colors.textMuted,
  },
});

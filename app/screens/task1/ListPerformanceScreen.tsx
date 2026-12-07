import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  type ListRenderItem,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import TaskHeader from '../../components/TaskHeader';
import { type Investment, thousandItems } from '../../data';
import { colors, radii, sizes, spacing, typography } from '../../theme';
import ListRow from './ListRow';
import useJsFps from './useJsFps';

type Mode = 'scrollview' | 'flatlist';

type Props = {
  onBack: () => void;
};

// Task 1: the same 1,000 rows rendered two ways.
//  - ScrollView builds all 1,000 rows straight away, even the ones far off screen.
//  - FlatList only builds the rows near the screen and recycles the space as you
//    scroll ("virtualisation"), so it starts faster and uses less memory.
// Turn on the Performance Monitor (dev menu) to read the UI and JS frame rates
// while you scroll each one.
export default function ListPerformanceScreen({ onBack }: Props) {
  const [mode, setMode] = useState<Mode>('scrollview');
  const [runId, setRunId] = useState(0); // changing this remounts the list
  const [mountMs, setMountMs] = useState<number | null>(null);
  const startRef = useRef(performance.now());

  const scrollRef = useRef<ScrollViewInstance>(null);
  const flatRef = useRef<FlatList<Investment>>(null);

  const { fps, lowest } = useJsFps(`${mode}-${runId}`);

  // Also print the numbers to the Metro terminal, so a test run can be copied
  // into the report instead of read off the screen.
  useEffect(() => {
    if (mountMs !== null) console.log(`[task1] ${mode} run ${runId}: mounted in ${mountMs} ms`);
  }, [mountMs]);
  useEffect(() => {
    console.log(`[task1] ${mode} run ${runId}: JS FPS ${fps} (lowest ${lowest ?? '-'})`);
  }, [fps, lowest]);

  function start(nextMode: Mode) {
    startRef.current = performance.now();
    setMountMs(null);
    setMode(nextMode);
    setRunId((n) => n + 1);
  }

  function scrollToEnd() {
    if (mode === 'scrollview') scrollRef.current?.scrollToEnd({ animated: true });
    else flatRef.current?.scrollToEnd({ animated: true });
  }

  function scrollToTop() {
    if (mode === 'scrollview') scrollRef.current?.scrollTo({ y: 0, animated: true });
    else flatRef.current?.scrollToOffset({ offset: 0, animated: true });
  }

  const renderItem = useCallback<ListRenderItem<Investment>>(({ item }) => <ListRow item={item} />, []);

  return (
    <View style={styles.screen}>
      <TaskHeader title="Task 1: List performance" subtitle="1,000 items, ScrollView vs FlatList" onBack={onBack}>
        <View style={styles.segment}>
          {(['scrollview', 'flatlist'] as const).map((m) => (
            <Pressable key={m} style={[styles.segmentItem, mode === m && styles.segmentActive]} onPress={() => start(m)}>
              <Text style={[styles.segmentText, mode === m && styles.segmentTextActive]}>
                {m === 'scrollview' ? 'ScrollView' : 'FlatList'}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.stats}>
          <Stat label="Mount time" value={mountMs === null ? '...' : `${mountMs} ms`} />
          <Stat label="JS FPS now" value={String(fps)} />
          <Stat label="JS FPS lowest" value={lowest === null ? '-' : String(lowest)} />
        </View>

        <View style={styles.actions}>
          <Action label="Scroll to end" onPress={scrollToEnd} />
          <Action label="Back to top" onPress={scrollToTop} />
          <Action label="Re-run" onPress={() => start(mode)} />
        </View>
      </TaskHeader>

      <View style={styles.list} key={`${mode}-${runId}`}>
        {mode === 'scrollview' ? (
          <ScrollView ref={scrollRef}>
            {thousandItems.map((item) => (
              <ListRow key={item.id} item={item} />
            ))}
          </ScrollView>
        ) : (
          <FlatList
            ref={flatRef}
            data={thousandItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            // Every row is the same height, so FlatList can work out where
            // row N is without rendering the rows above it.
            getItemLayout={(_, index) => ({ length: sizes.listRow, offset: sizes.listRow * index, index })}
            initialNumToRender={12}
            maxToRenderPerBatch={10}
            windowSize={11}
          />
        )}
        <MountTimer start={startRef.current} onDone={setMountMs} />
      </View>
    </View>
  );
}

// Rendered after the list, so its effect runs once the whole list has been
// committed. The extra animation frame waits for that commit to be drawn.
function MountTimer({ start, onDone }: { start: number; onDone: (ms: number) => void }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => onDone(Math.round(performance.now() - start)));
    return () => cancelAnimationFrame(id);
  }, [start, onDone]);
  return null;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Action({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.action} onPress={onPress}>
      <Text style={styles.actionText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  segment: {
    flexDirection: 'row',
    padding: spacing.xs,
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radii.full,
  },
  segmentItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
  },
  segmentActive: {
    backgroundColor: colors.surfaceRaised,
  },
  segmentText: {
    ...typography.label,
    color: colors.textMuted,
  },
  segmentTextActive: {
    color: colors.text,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stat: {
    flex: 1,
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
  },
  statValue: {
    ...typography.amount,
    color: colors.positive,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  action: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    backgroundColor: colors.pill,
    borderRadius: radii.full,
  },
  actionText: {
    ...typography.label,
    color: colors.text,
  },
  list: {
    flex: 1,
  },
});

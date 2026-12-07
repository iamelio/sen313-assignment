import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import TabBar, { type TabKey } from '../../components/TabBar';
import { colors } from '../../theme';
import FeedScreen from './FeedScreen';
import InvestScreen from './InvestScreen';

type Props = {
  onExit: () => void; // back to the assignment menu
};

// Task 2: the two screenshot screens with the fixed footer.
// Column layout: the current screen (flex: 1) on top, TabBar underneath.
// Because the screen takes flex: 1 and the TabBar has no flex, the TabBar
// keeps its natural height and stays pinned to the bottom.
export default function EnergyApp({ onExit }: Props) {
  const [screen, setScreen] = useState<'invest' | 'feed'>('invest');

  function handleTabPress(key: TabKey) {
    if (key === 'home') onExit(); // the Home tab has no design, so it returns to the menu
    if (key === 'invest') setScreen('invest');
    if (key === 'feed') setScreen('feed');
  }

  return (
    <View style={styles.app}>
      <View style={styles.content}>
        {screen === 'invest' ? (
          <InvestScreen onOpenStory={() => setScreen('feed')} />
        ) : (
          <FeedScreen onBack={() => setScreen('invest')} />
        )}
      </View>

      <TabBar activeTab={screen} onTabPress={handleTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
});

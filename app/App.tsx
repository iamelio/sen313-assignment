import {
  Outfit_300Light,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  useFonts,
} from '@expo-google-fonts/outfit';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MenuScreen, { type TaskScreen } from './screens/MenuScreen';
import ListPerformanceScreen from './screens/task1/ListPerformanceScreen';
import EnergyApp from './screens/task2/EnergyApp';
import PlatformCardScreen from './screens/task3/PlatformCardScreen';
import TokensScreen from './screens/task4/TokensScreen';
import { colors } from './theme';

type Screen = 'menu' | TaskScreen;

export default function App() {
  const [fontsLoaded] = useFonts({
    Outfit_300Light,
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
  });

  const [screen, setScreen] = useState<Screen>('menu');
  const goToMenu = () => setScreen('menu');

  // Android back button returns to the menu instead of closing the app.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'menu') return false;
      setScreen('menu');
      return true;
    });
    return () => sub.remove();
  }, [screen]);

  if (!fontsLoaded) {
    return <View style={styles.app} />;
  }

  return (
    <SafeAreaProvider>
      <View style={styles.app}>
        {screen === 'menu' && <MenuScreen onOpen={setScreen} />}
        {screen === 'task1' && <ListPerformanceScreen onBack={goToMenu} />}
        {screen === 'task2' && <EnergyApp onExit={goToMenu} />}
        {screen === 'task3' && <PlatformCardScreen onBack={goToMenu} />}
        {screen === 'task4' && <TokensScreen onBack={goToMenu} />}

        <StatusBar style="light" />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

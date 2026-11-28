import { useEffect, useState } from 'react';
import { AccessibilityInfo, View, ScrollView, StyleSheet } from 'react-native';
import { FooterMenu } from './FooterMenu';
import { HeaderMenu } from './HeaderMenu';
import { AnimatedScreenTransition } from './AnimatedScreenTransition';
import { Home } from '~/screens/Home';
import { useAppContext } from '~/context/AppContext';
import { News } from '~/screens/News';
import { Live } from '~/screens/Live';
import { Programs } from '~/screens/Programs';
import { Grid } from '~/screens/Grid';
import { Privacy } from '~/screens/Privacy';
import { Social } from '~/screens/Social';
import { Colors } from '~/constants/colors';

const screens = {
  home: Home,
  news: News,
  live: Live,
  programs: Programs,
  grid: Grid,
  privacy: Privacy,
  social: Social,
};
const screenOrder = Object.keys(screens);

export const ScreenContent = () => {
  const { currentScreen, previousScreen } = useAppContext();
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    let active = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    void AccessibilityInfo.isReduceMotionEnabled().then(
      (enabled) => {
        if (active) setReduceMotion(enabled);
      },
      () => {}
    );
    return () => {
      active = false;
      subscription?.remove();
    };
  }, []);

  const Screen = screens[currentScreen];
  const direction = previousScreen
    ? screenOrder.indexOf(currentScreen) > screenOrder.indexOf(previousScreen)
      ? 'right'
      : 'left'
    : undefined;

  return (
    <View style={styles.container}>
      <HeaderMenu />
      <AnimatedScreenTransition
        key={currentScreen}
        direction={reduceMotion ? undefined : direction}>
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
          <Screen />
        </ScrollView>
      </AnimatedScreenTransition>
      <FooterMenu />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingVertical: 8,
  },
});

import { View, ScrollView, StyleSheet } from 'react-native';
import { FooterMenu } from './FooterMenu';
import { HeaderMenu } from './HeaderMenu';
import { AnimatedScreenTransition } from './AnimatedScreenTransition';
import { Home } from '~/screens/Home';
import { useAppContext } from '~/context/AppContext';
import { News } from '~/screens/News';
import { Live } from '~/screens/Live';
import { Programs } from '~/screens/Programs';
import { Grid } from '~/screens/Grid';
import { Colors } from '~/constants/colors';

export const ScreenContent = () => {

  const { isHome, isLive, isPrograms, isGrid, isNews, currentScreen, previousScreen } = useAppContext();

  // Determina a direção da animação baseada na ordem das telas
  const getAnimationDirection = (screen: string) => {
    const screenOrder = ['home', 'news', 'live', 'programs', 'grid'];
    const currentIndex = screenOrder.indexOf(currentScreen || 'home');
    const previousIndex = screenOrder.indexOf(previousScreen || 'home');
    return currentIndex > previousIndex ? 'right' : 'left';
  };

  return (
    <View style={styles.container}>
      <HeaderMenu />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.content}>
          <AnimatedScreenTransition isActive={isHome} direction={getAnimationDirection('home')}>
            <Home />
          </AnimatedScreenTransition>
          
          <AnimatedScreenTransition isActive={isNews} direction={getAnimationDirection('news')}>
            <News />
          </AnimatedScreenTransition>
          
          <AnimatedScreenTransition isActive={isLive} direction={getAnimationDirection('live')}>
            <Live />
          </AnimatedScreenTransition>
          
          <AnimatedScreenTransition isActive={isPrograms} direction={getAnimationDirection('programs')}>
            <Programs />
          </AnimatedScreenTransition>
          
          <AnimatedScreenTransition isActive={isGrid} direction={getAnimationDirection('grid')}>
            <Grid />
          </AnimatedScreenTransition>
        </View>
      </ScrollView>
      <FooterMenu />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.gray50,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  content: {
    flex: 1,
    position: 'relative',
  },
});


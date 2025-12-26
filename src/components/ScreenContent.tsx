import { View, ScrollView, StyleSheet } from 'react-native';
import { FooterMenu } from './FooterMenu';
import { HeaderMenu } from './HeaderMenu';
import { Home } from '~/screens/Home';
import { useAppContext } from '~/context/AppContext';
import { News } from '~/screens/News';
import { Live } from '~/screens/Live';
import { Programs } from '~/screens/Programs';
import { Grid } from '~/screens/Grid';
import { Colors } from '~/constants/colors';

export const ScreenContent = () => {

  const { isHome, isLive, isPrograms, isGrid, isNews } = useAppContext();


  return (
    <View style={styles.container}>
      <HeaderMenu />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.content}>
          {isHome ? <Home /> : <></>}
          {isNews ? <News /> : <></>}
          {isLive ? <Live /> : <></>}
          {isPrograms ? <Programs /> : <></>}
          {isGrid ? <Grid /> : <></>}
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
  },
  content: {
    flex: 1,
    padding: 16,
  },
});


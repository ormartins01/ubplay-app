import { View, ScrollView, StyleSheet } from 'react-native';
// Update the import path if FooterMenu is in a different folder, for example:
import { HeaderMenu } from './HeaderMenu';
import { useAppContext } from '../context/AppContext';
import { FooterMenu } from './FooterMenu';
import { Home } from '../screens/Home';
import { News } from '../screens/News';
import { Live } from '../screens/Live';
import { Programs } from '../screens/Programs';
import { Grid } from '../screens/Grid';

export const ScreenContent = () => {

  const { isHome, isLive, isPrograms, isGrid, isNews } = useAppContext();


  return (
    <View style={styles.container}>
      <HeaderMenu />
      <ScrollView style={styles.scrollView} contentContainerStyle={{ flexGrow: 1 }}>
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
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#f9fafb', // bg-gray-50
  },
  content: {
    flex: 1,
    padding: 16, // p-4
  },
});;


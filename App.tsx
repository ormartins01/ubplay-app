import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { LogBox } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './global.css';
import { ScreenContent } from '~/components/ScreenContent';
import { MyContextProvider } from '~/context/AppContext';

// Suprimir aviso de SafeAreaView depreciado (já estamos usando react-native-safe-area-context)
LogBox.ignoreLogs(['SafeAreaView has been deprecated']);

// Manter a splash screen visível enquanto carregamos recursos
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  useEffect(() => {
    if (appIsReady) {
      // Esconder a splash screen quando o app estiver pronto
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null; // Manter a splash screen visível
  }

  return (
    <SafeAreaProvider>
      <MyContextProvider>
        <ScreenContent />
        <StatusBar style="light" />
      </MyContextProvider>
    </SafeAreaProvider>
  );
}

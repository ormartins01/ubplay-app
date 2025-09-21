import { StatusBar } from 'expo-status-bar';
import './global.css';
import { ScreenContent } from './src/components/ScreenContent';
import { MyContextProvider } from './src/context/AppContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {

  return (
    <SafeAreaProvider>
      <MyContextProvider>
        <ScreenContent />
        <StatusBar style="light" />
      </MyContextProvider>
    </SafeAreaProvider>
  );
}

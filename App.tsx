import { StatusBar } from 'expo-status-bar';
import { ScreenContent } from '~/components/ScreenContent';
import { MyContextProvider } from '~/context/AppContext';

export default function App() {

  return (
    <MyContextProvider>
      <ScreenContent />
      <StatusBar style="light" />
    </MyContextProvider>
  );
}

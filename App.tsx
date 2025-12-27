import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScreenContent } from '~/components/ScreenContent';
import { MyContextProvider } from '~/context/AppContext';
import { AnimatedSplashScreen } from '~/components/AnimatedSplashScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <AnimatedSplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <MyContextProvider>
      <ScreenContent />
      <StatusBar style="light" />
    </MyContextProvider>
  );
}

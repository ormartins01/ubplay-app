import { createContext, useContext, useState, type ReactNode } from 'react';

type Screen = 'home' | 'news' | 'live' | 'programs' | 'grid' | 'privacy' | 'social';

type NavigationState = {
  currentScreen: Screen;
  previousScreen: Screen | null;
};

type AppContextValue = NavigationState & {
  navigateToScreen: (screen: Screen) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const MyContextProvider = ({ children }: { children: ReactNode }) => {
  const [navigation, setNavigation] = useState<NavigationState>({
    currentScreen: 'home',
    previousScreen: null,
  });

  function navigateToScreen(screen: Screen) {
    setNavigation((current) =>
      current.currentScreen === screen
        ? current
        : { currentScreen: screen, previousScreen: current.currentScreen }
    );
  }

  return (
    <AppContext.Provider value={{ ...navigation, navigateToScreen }}>
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within MyContextProvider');
  return context;
}

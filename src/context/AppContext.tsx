import React, { createContext, useState, ReactNode, useContext } from "react";

type ScreenType = 'home' | 'news' | 'live' | 'programs' | 'grid' | null;

interface MyContextType {
  state: string | null;
  updateState: (newState: string) => void;
  currentScreen: ScreenType;
  previousScreen: ScreenType;
  navigateToScreen: (screen: ScreenType) => void;
  isHome: boolean;
  setIsHome: React.Dispatch<React.SetStateAction<boolean>>;
  isAboutUs: boolean;
  setIsAboutUs: React.Dispatch<React.SetStateAction<boolean>>;
  isPrograms: boolean;
  setIsPrograms: React.Dispatch<React.SetStateAction<boolean>>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isLive: boolean;
  setIsLive: React.Dispatch<React.SetStateAction<boolean>>;
  isGrid: boolean;
  setIsGrid: React.Dispatch<React.SetStateAction<boolean>>;
  isNews: boolean;
  setIsNews: React.Dispatch<React.SetStateAction<boolean>>;
}

const MyContext = createContext<MyContextType | undefined>(undefined);

interface MyContextProviderProps {
  children: ReactNode;
}

export const MyContextProvider = ({ children }: MyContextProviderProps) => {
  const [isHome, setIsHome] = React.useState(true);
  const [isAboutUs, setIsAboutUs] = React.useState(false);
  const [isPrograms, setIsPrograms] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isLive, setIsLive] = React.useState(false);
  const [isGrid, setIsGrid] = React.useState(false);
  const [isNews, setIsNews] = React.useState(false);
  
  const [currentScreen, setCurrentScreen] = React.useState<ScreenType>('home');
  const [previousScreen, setPreviousScreen] = React.useState<ScreenType>(null);

  const [state, setState] = useState<string | null>(null);

  const updateState = (newState: string) => {
    setState(newState);
  };

  const navigateToScreen = (screen: ScreenType) => {
    // Desativa todas as telas
    setIsHome(false);
    setIsNews(false);
    setIsLive(false);
    setIsPrograms(false);
    setIsGrid(false);

    // Armazena a tela anterior
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen);

    // Ativa a tela desejada
    switch (screen) {
      case 'home':
        setIsHome(true);
        break;
      case 'news':
        setIsNews(true);
        break;
      case 'live':
        setIsLive(true);
        break;
      case 'programs':
        setIsPrograms(true);
        break;
      case 'grid':
        setIsGrid(true);
        break;
    }
  };

  return (
    <MyContext.Provider
      value={{
        state,
        updateState,
        currentScreen,
        previousScreen,
        navigateToScreen,
        isHome,
        setIsHome,
        isLive,
        setIsLive,
        isGrid,
        setIsGrid,
        isNews,
        setIsNews,
        isAboutUs,
        setIsAboutUs,
        isPrograms,
        setIsPrograms,
        isModalOpen,
        setIsModalOpen,
      }}
    >
      {children}
    </MyContext.Provider>
  );
};

export const useAppContext = (): MyContextType => {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};

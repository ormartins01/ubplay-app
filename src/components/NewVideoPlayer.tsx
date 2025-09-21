import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, View, AppState, Platform, AppStateStatus, Image, ActivityIndicator, Dimensions, ScrollView, RefreshControl } from 'react-native';
import { useKeepAwake } from 'expo-keep-awake';

const videoSource =
  "https://rtisoluctions.com.br/hlstvci/test.m3u8";

const { width: screenWidth } = Dimensions.get('window');

// Componente interno para gerenciar o player
function VideoPlayerComponent({ 
  onPlayerReady, 
  isActive 
}: { 
  onPlayerReady: (player: any) => void;
  isActive: boolean;
}) {
  const player = useVideoPlayer(videoSource, player => {
    player.muted = false;
    player.volume = 1.0;
    player.audioMixingMode = 'duckOthers';
    
    onPlayerReady(player);
    
    // Agenda a reprodução para depois que o componente estiver pronto
    if (isActive) {
      setTimeout(() => {
        try {
          if (player && isActive) {
            player.play();
          }
        } catch (error) {
          console.log('Erro ao iniciar reprodução:', error);
        }
      }, 1000);
    }
  });

  return (
    <VideoView 
      style={styles.video} 
      player={player} 
      startsPictureInPictureAutomatically 
    />
  );
}

export default function NewVideoPlayer() {
  const [key, setKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const appStateRef = useRef(AppState.currentState);
  const playerInstanceRef = useRef<any>(null);
  const isActiveRef = useRef(true);
  const mountedRef = useRef(true);

  useKeepAwake();

  // Controla o loading inicial por 3 segundos
  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      setShowPlayer(true);
    }, 3000);

    return () => clearTimeout(loadingTimer);
  }, []);

  // Detecta mudanças no estado do app
  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (appStateRef.current.match(/inactive|background/) && nextAppState === 'active') {
        // App voltou do segundo plano
        isActiveRef.current = true;
        setIsLoading(true);
        setShowPlayer(false);

        // Limpa a instância anterior
        playerInstanceRef.current = null;

        // Recria o player após um breve delay
        setTimeout(() => {
          if (mountedRef.current) {
            setKey(prevKey => prevKey + 1);
            setTimeout(() => {
              if (mountedRef.current) {
                setIsLoading(false);
                setShowPlayer(true);
              }
            }, 3000);
          }
        }, 100);
      } else if (nextAppState.match(/inactive|background/)) {
        // App foi para segundo plano
        isActiveRef.current = false;
        try {
          if (playerInstanceRef.current) {
            playerInstanceRef.current.pause();
          }
        } catch (error) {
          console.log('Erro ao pausar player:', error);
        }
      }
      appStateRef.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription?.remove();
    };
  }, []);

  // Callback quando o player estiver pronto
  const handlePlayerReady = useCallback((player: any) => {
    playerInstanceRef.current = player;
  }, []);

  // Função para refresh pull-to-refresh
  const onRefresh = useCallback(() => {
    if (refreshing) return;
    setRefreshing(true);
    setShowPlayer(false);
    
    try {
      if (playerInstanceRef.current) {
        playerInstanceRef.current.pause();
      }
    } catch (e) {
      console.log('Erro ao pausar durante refresh:', e);
    }

    playerInstanceRef.current = null;

    // Recria o player após um breve delay
    setTimeout(() => {
      if (mountedRef.current) {
        setKey(prev => prev + 1);
        setRefreshing(false);
        setShowPlayer(true);
      }
    }, 1500);
  }, [refreshing]);

  // Cleanup ao desmontar o componente
  useEffect(() => {
    mountedRef.current = true;
    
    return () => {
      mountedRef.current = false;
      try {
        if (playerInstanceRef.current) {
          playerInstanceRef.current.pause();
        }
      } catch (error) {
        console.log('Erro no cleanup:', error);
      }
      playerInstanceRef.current = null;
    };
  }, []);

  // Tela de loading com banner da TVCI
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Image
          source={require('../../assets/slide-tvci.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.loadingIndicatorContainer}>
          <ActivityIndicator
            size="large"
            color="#0066CC"
            style={styles.loadingIndicator}
          />
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={styles.contentContainer}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#0066CC"
          colors={["#0066CC"]}
          title="Atualizando stream..."
          titleColor="#0066CC"
        />
      }
      showsVerticalScrollIndicator={false}
    >
      <View key={key} style={styles.videoContainer}>
        {showPlayer ? (
          <VideoPlayerComponent 
            onPlayerReady={handlePlayerReady}
            isActive={isActiveRef.current}
          />
        ) : (
          <View style={styles.video}>
            <ActivityIndicator size="large" color="#0066CC" />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    width: "100%",
  },
  contentContainer: {
    width: "96%",
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    alignSelf: "center",
  },
  videoContainer: {
    width: "100%",
    alignItems: "center",
  },
  loadingContainer: {
    width: "96%",
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000",
  },
  logo: {
    width: screenWidth - 13,
    height: (screenWidth - 13) * (9 / 16),
    borderRadius: 4,
  },
  loadingIndicatorContainer: {
    position: "absolute",
    bottom: "10%",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingIndicator: {
    transform: [{ scale: 1 }],
  },
  heading: {
    fontSize: 20,
  },
  video: {
    marginTop: 16,
    width: 386,
    aspectRatio: 16 / 9,
    borderRadius: 6,
    marginBottom: 16,
  },
});

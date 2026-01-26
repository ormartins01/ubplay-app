import React, { useEffect, useState, useRef } from 'react';
import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, View, AppState, AppStateStatus, Image, ActivityIndicator, Dimensions, TouchableOpacity, Text, TouchableWithoutFeedback } from 'react-native';
import { useKeepAwake } from 'expo-keep-awake';

const videoSource =
  "https://tv03.zas.media:1936/ubplay/ubplay/playlist.m3u8";

const { width: screenWidth } = Dimensions.get('window');

export default function NewVideoPlayer() {
  const [key, setKey] = useState(0);
  const [shouldRecreatePlayer, setShouldRecreatePlayer] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const appStateRef = useRef(AppState.currentState);
  const playerRef = useRef<any>(null);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);

  useKeepAwake();

  // Define antes de qualquer uso
  const scheduleHideControls = (delay = 2000) => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setShowControls(false), delay);
  };

  // Controla o loading inicial por 3 segundos
  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(loadingTimer);
  }, []);

  // Detecta mudanças no estado do app (não recria mais o player ao voltar)
  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (appStateRef.current.match(/inactive|background/) && nextAppState === 'active') {
        // Apenas retoma a reprodução e mostra controles brevemente
        try {
          playerRef.current?.play?.();
        } catch (e) {
          // ignore
        }
        setShowControls(true);
        scheduleHideControls();
      }
      appStateRef.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription?.remove();
  }, []);

  const player = useVideoPlayer(videoSource, player => {
    playerRef.current = player;
    player.muted = false;
    player.volume = 0.6;
    player.audioMixingMode = 'duckOthers';
    player.play();
    setIsPlaying(true);
    // mostra controles inicialmente e programa auto-hide
    setShowControls(true);
    scheduleHideControls();
  });

  // limpar timer ao desmontar
  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  // tocar na área do vídeo revela controles e agenda ocultar novamente
  const handleTapVideo = () => {
    setShowControls(true);
    scheduleHideControls();
  };

  const handleReload = () => {
    setKey(prevKey => prevKey + 1);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  };

  const handlePlayPause = () => {
    try {
      if (!playerRef.current) return;
      if (isPlaying) {
        playerRef.current.pause();
        setIsPlaying(false);
      } else {
        playerRef.current.play();
        setIsPlaying(true);
      }
      // sempre mostrar feedback breve e ocultar depois
      setShowControls(true);
      scheduleHideControls();
    } catch (e) {
      console.log('Erro ao alternar play/pause:', e);
    }
  };

  // Se estiver recriando o player, não renderiza nada temporariamente
  if (shouldRecreatePlayer) {
    return <View style={styles.contentContainer} />;
  }

  // Tela de loading com banner da TVCI
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Image
          source={require('../../assets/slide-ubplay.png')}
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
    <View style={styles.videoWrapper}>
      <TouchableWithoutFeedback onPress={handleTapVideo}>
        <View style={styles.videoContainer}>
          <VideoView 
            key={key}
            style={styles.video}
            player={player}
            nativeControls={false}
            contentFit="contain"
            startsPictureInPictureAutomatically
          />

          {/* Overlay central de controles com auto-ocultação */}
          {showControls && (
            <View style={styles.centerControlsOverlay} pointerEvents="box-none">
              <TouchableOpacity style={styles.centerControlButton} onPress={handlePlayPause} activeOpacity={0.7}>
                <Text style={styles.centerControlText}>{isPlaying ? '⏸︎' : '▶︎'}</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>
    </View>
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
  videoWrapper: {
    width: "60%",
    alignItems: "center",
  },
  videoContainer: {
    width: "100%",
    alignItems: "center",
    // garante posição relativa para overlay absoluto
    position: 'relative',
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
    bottom: "15%",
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
  centerControlsOverlay: {
    position: 'absolute',
    top: 16,
    left: 0,
    right: 0,
    // altura igual à altura do vídeo 16:9 baseado na largura usada
    height: 386 / (16 / 9),
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerControlButton: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 36,
  },
  centerControlText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
});

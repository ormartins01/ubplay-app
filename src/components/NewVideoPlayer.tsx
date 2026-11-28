import { useEffect, useState, useRef } from 'react';
import { useVideoPlayer, VideoView } from 'expo-video';
import {
  StyleSheet,
  View,
  AppState,
  AppStateStatus,
  Image,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
  Text,
  TouchableWithoutFeedback,
} from 'react-native';
import { useKeepAwake } from 'expo-keep-awake';
import { Colors } from '~/constants/colors';

export const videoSource = 'https://tv03.zas.media:1936/ubplay/ubplay/playlist.m3u8';

const { width: screenWidth } = Dimensions.get('window');

export default function NewVideoPlayer() {
  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const appStateRef = useRef(AppState.currentState);
  const playerRef = useRef<ReturnType<typeof useVideoPlayer> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useKeepAwake();

  const scheduleHideControls = (delay = 2000) => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setShowControls(false), delay);
  };

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(loadingTimer);
  }, []);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      const previousState = appStateRef.current;
      appStateRef.current = nextAppState;
      if (previousState.match(/inactive|background/) && nextAppState === 'active') {
        setShowControls(true);
        scheduleHideControls();
        try {
          playerRef.current?.play();
        } catch {
          return;
        }
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription?.remove();
  }, []);

  const player = useVideoPlayer(videoSource, (player) => {
    playerRef.current = player;
    player.muted = false;
    player.volume = 0.6;
    player.audioMixingMode = 'duckOthers';
    player.play();
    setIsPlaying(true);
    setShowControls(true);
    scheduleHideControls();
  });

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const handleTapVideo = () => {
    setShowControls(true);
    scheduleHideControls();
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
      setShowControls(true);
      scheduleHideControls();
    } catch (e) {
      console.log('Erro ao alternar play/pause:', e);
    }
  };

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
            color={Colors.brandLime}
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
            style={styles.video}
            player={player}
            nativeControls={false}
            contentFit="contain"
            startsPictureInPictureAutomatically
          />

          {showControls && (
            <View style={styles.centerControlsOverlay} pointerEvents="box-none">
              <TouchableOpacity
                style={styles.centerControlButton}
                onPress={handlePlayPause}
                activeOpacity={0.7}>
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
  videoWrapper: {
    width: '60%',
    alignItems: 'center',
  },
  videoContainer: {
    width: '100%',
    alignItems: 'center',
    position: 'relative',
  },
  loadingContainer: {
    width: '96%',
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.mediaBackground,
  },
  logo: {
    width: screenWidth - 13,
    height: (screenWidth - 13) * (9 / 16),
    borderRadius: 4,
  },
  loadingIndicatorContainer: {
    position: 'absolute',
    bottom: '15%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingIndicator: {
    transform: [{ scale: 1 }],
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
    height: 386 / (16 / 9),
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerControlButton: {
    backgroundColor: Colors.mediaOverlay,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 36,
  },
  centerControlText: {
    color: Colors.surface,
    fontSize: 20,
    fontWeight: '700',
  },
});

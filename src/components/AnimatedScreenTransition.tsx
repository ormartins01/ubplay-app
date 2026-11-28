import { useEffect, useState, type ReactNode } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';

type Props = {
  children: ReactNode;
  direction?: 'left' | 'right';
};

export const AnimatedScreenTransition = ({ children, direction }: Props) => {
  const [translateX] = useState(
    () => new Animated.Value(direction === 'left' ? -32 : direction === 'right' ? 32 : 0)
  );

  useEffect(() => {
    if (!direction) {
      translateX.setValue(0);
      return;
    }

    const animation = Animated.timing(translateX, {
      toValue: 0,
      duration: 230,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();
    return () => animation.stop();
  }, [direction, translateX]);

  return (
    <View style={styles.viewport}>
      <Animated.View style={[styles.screen, { transform: [{ translateX }] }]}>
        {children}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewport: {
    flex: 1,
    overflow: 'hidden',
  },
  screen: {
    flex: 1,
  },
});

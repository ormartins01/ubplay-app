import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Easing } from 'react-native';

interface AnimatedScreenTransitionProps {
    children: React.ReactNode;
    isActive: boolean;
    direction?: 'left' | 'right';
}

export const AnimatedScreenTransition = ({
    children,
    isActive,
    direction = 'right',
}: AnimatedScreenTransitionProps) => {
    const [shouldRender, setShouldRender] = useState(isActive);
    const translateX = useRef(new Animated.Value(isActive ? 0 : (direction === 'right' ? 300 : -300))).current;
    const opacity = useRef(new Animated.Value(isActive ? 1 : 0)).current;

    useEffect(() => {
        if (isActive) {
            setShouldRender(true);
            // Anima entrada
            Animated.parallel([
                Animated.timing(translateX, {
                    toValue: 0,
                    duration: 400,
                    easing: Easing.out(Easing.cubic),
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 400,
                    easing: Easing.out(Easing.cubic),
                    useNativeDriver: true,
                }),
            ]).start();
        } else if (shouldRender) {
            // Anima saída
            Animated.parallel([
                Animated.timing(translateX, {
                    toValue: direction === 'right' ? -300 : 300,
                    duration: 300,
                    easing: Easing.in(Easing.cubic),
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 300,
                    easing: Easing.in(Easing.cubic),
                    useNativeDriver: true,
                }),
            ]).start(({ finished }) => {
                if (finished) {
                    setShouldRender(false);
                }
            });
        }
    }, [isActive]);

    if (!shouldRender) {
        return null;
    }

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    transform: [{ translateX }],
                    opacity,
                },
            ]}
        >
            {children}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 0,
    },
});

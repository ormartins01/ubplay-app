import { useCallback, useEffect, useRef, useState } from 'react';
import { Dimensions, Image, ImageSourcePropType, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors } from '~/constants/colors';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const BANNER_HEIGHT = screenHeight / 6;
const BANNER_MARGIN = 6;
const BANNER_WIDTH = screenWidth - (BANNER_MARGIN * 2);

// Adicione aqui todos os PNGs existentes em assets/banners
const banners: ImageSourcePropType[] = [
    require('../../assets/banners/ban-esporte-r.jpg'),
    require('../../assets/banners/capa-site-capaz.png'),
    require('../../assets/banners/ban-1ed-r.png'),
    require('../../assets/banners/ban-manha-r.png'),
];

export const BannerCarousel = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const handleScroll = useCallback((event: any) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const index = Math.round(scrollPosition / screenWidth);
        setActiveIndex(index);
    }, []);

    const hasBanners = banners.length > 0;

    // Auto-scroll do carrossel a cada 4 segundos
    useEffect(() => {
        if (!hasBanners || banners.length <= 1) return;

        intervalRef.current = setInterval(() => {
            setActiveIndex((prevIndex) => {
                const nextIndex = (prevIndex + 1) % banners.length;
                scrollViewRef.current?.scrollTo({
                    x: nextIndex * screenWidth,
                    animated: true,
                });
                return nextIndex;
            });
        }, 6000);

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [hasBanners]);

    return (
        <View style={styles.carouselContainer}>
            {hasBanners ? (
                <>
                    <ScrollView
                        ref={scrollViewRef}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        scrollEventThrottle={16}
                        onMomentumScrollEnd={handleScroll}
                    >
                        {banners.map((banner, index) => (
                            <View key={index} style={styles.bannerWrapper}>
                                <View style={styles.bannerCard}>
                                    <Image
                                        source={banner}
                                        style={styles.bannerImage}
                                        resizeMode="cover"
                                    />
                                </View>
                            </View>
                        ))}
                    </ScrollView>

                    <View style={styles.paginationContainer}>
                        {banners.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.paginationDot,
                                    index === activeIndex && styles.paginationDotActive,
                                ]}
                            />
                        ))}
                    </View>
                </>
            ) : (
                <View style={styles.placeholderBanner}>
                    <Text style={styles.placeholderText}>
                        Adicione banners em assets/banners
                    </Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    carouselContainer: {
        height: BANNER_HEIGHT,
        justifyContent: 'center',
    },
    bannerWrapper: {
        width: screenWidth,
        alignItems: 'center',
    },
    bannerCard: {
        width: BANNER_WIDTH,
        height: BANNER_HEIGHT,
        borderRadius: 10,
        overflow: 'hidden',
        backgroundColor: Colors.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 6,
    },
    bannerImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    placeholderBanner: {
        width: BANNER_WIDTH,
        height: BANNER_HEIGHT,
        marginHorizontal: BANNER_MARGIN,
        borderRadius: 14,
        backgroundColor: Colors.gray600,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
    paginationContainer: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 12,
        alignSelf: 'center',
        backgroundColor: 'rgba(0,0,0,0.25)',
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.5)',
        marginHorizontal: 4,
    },
    paginationDotActive: {
        backgroundColor: Colors.white,
        width: 20,
    },
});

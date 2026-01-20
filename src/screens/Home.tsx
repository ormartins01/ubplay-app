import { useCallback, useRef, useState } from 'react';
import { Dimensions, Image, ImageSourcePropType, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors } from '~/constants/colors';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const BANNER_HEIGHT = screenHeight / 3;
const BANNER_MARGIN = 16;
const BANNER_WIDTH = screenWidth - (BANNER_MARGIN * 2);

// Adicione aqui todos os PNGs existentes em assets/banners
const banners: ImageSourcePropType[] = [
    // Exemplo:
    // require('../../assets/banners/banner1.png'),
    // require('../../assets/banners/banner2.png'),
];

export const Home = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);

    const handleScroll = useCallback((event: any) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const index = Math.round(scrollPosition / (BANNER_WIDTH + BANNER_MARGIN));
        setActiveIndex(index);
    }, []);

    const hasBanners = banners.length > 0;

    return (
        <View style={styles.screenContainer}>
            <View style={styles.carouselContainer}>
                {hasBanners ? (
                    <>
                        <ScrollView
                            ref={scrollViewRef}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            snapToInterval={BANNER_WIDTH + BANNER_MARGIN}
                            decelerationRate="fast"
                            scrollEventThrottle={16}
                            onMomentumScrollEnd={handleScroll}
                            contentContainerStyle={styles.carouselContent}
                            snapToAlignment="start"
                        >
                            {banners.map((banner, index) => (
                                <View key={index} style={styles.bannerCard}>
                                    <Image
                                        source={banner}
                                        style={styles.bannerImage}
                                        resizeMode="cover"
                                    />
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

            <View style={styles.contentCard}>
                <Text style={styles.title}>Welcome to UbPlay!</Text>
                <Text style={styles.text}>This is your Home app content.</Text>
                <Text style={styles.text}>Explore more features in the app!</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    carouselContainer: {
        height: BANNER_HEIGHT,
        width: screenWidth,
        justifyContent: 'center',
    },
    carouselContent: {
        paddingHorizontal: BANNER_MARGIN,
        alignItems: 'center',
    },
    bannerCard: {
        width: BANNER_WIDTH,
        height: BANNER_HEIGHT,
        borderRadius: 14,
        overflow: 'hidden',
        marginRight: BANNER_MARGIN,
        backgroundColor: Colors.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 6,
    },
    bannerImage: {
        width: '100%',
        height: '100%',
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
    contentCard: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.white,
        marginTop: 24,
        marginHorizontal: 16,
        marginBottom: 48,
        padding: 24,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.ubplayBlue,
    },
    text: {
        fontSize: 16,
        color: Colors.gray600,
        marginTop: 8,
    },
});


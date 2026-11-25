import { useEffect, useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { Colors } from '~/constants/colors';
import banners from '~/data/homeBanners.json';

export const BannerCarousel = () => {
  const { width } = useWindowDimensions();
  const pageWidth = Math.min(width, 1000);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const index = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
    setActiveIndex(Math.max(0, Math.min(index, banners.length - 1)));
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      const nextIndex = (activeIndex + 1) % banners.length;
      scrollViewRef.current?.scrollTo({ x: nextIndex * pageWidth, animated: true });
      setActiveIndex(nextIndex);
    }, 6000);

    return () => clearTimeout(timer);
  }, [activeIndex, pageWidth]);

  return (
    <View style={[styles.container, { width: pageWidth }]}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}>
        {banners.map((uri) => (
          <View key={uri} style={[styles.page, { width: pageWidth }]}>
            <Image source={{ uri }} style={styles.image} resizeMode="contain" />
          </View>
        ))}
      </ScrollView>

      <View style={styles.pagination}>
        {banners.map((uri, index) => (
          <View key={uri} style={[styles.dot, index === activeIndex && styles.activeDot]} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 6 },
  page: { paddingHorizontal: 6 },
  image: {
    width: '100%',
    aspectRatio: 4.8,
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 10,
  },
  pagination: { flexDirection: 'row', justifyContent: 'center', gap: 5 },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: Colors.navigationInactive },
  activeDot: { width: 14, backgroundColor: Colors.brandBlue },
});

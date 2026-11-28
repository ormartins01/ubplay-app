import { StyleSheet, View } from 'react-native';
import { BannerCarousel } from '~/components/BannerCarousel';
import { ContentCarousel } from '~/components/ContentCarousel';
import { StaticBanner } from '~/components/StaticBanner';
import NewVideoPlayer from '~/components/NewVideoPlayer';
import { useAppContext } from '~/context/AppContext';
import homeNews from '~/data/homeNews.json';
import programs from '~/data/programs.json';
import { useNewsFeed } from '~/lib/useNewsFeed';

export const Home = () => {
  const { navigateToScreen } = useAppContext();
  const { articles } = useNewsFeed();
  const featuredNews = articles.length ? articles.slice(0, 6) : homeNews;

  return (
    <View style={styles.screenContainer}>
      <BannerCarousel />
      <StaticBanner />
      <NewVideoPlayer />
      <View style={styles.carousels}>
        <ContentCarousel
          title="Notícias"
          items={featuredNews}
          onViewAll={() => navigateToScreen('news')}
        />
        <ContentCarousel
          title="Programas"
          items={programs}
          onViewAll={() => navigateToScreen('programs')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    gap: 10,
    alignItems: 'center',
  },
  carousels: {
    width: '100%',
    gap: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
});

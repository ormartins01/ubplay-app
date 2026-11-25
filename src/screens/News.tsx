import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Colors } from '~/constants/colors';
import { newsUrl } from '~/lib/newsFeed';
import { useNewsFeed } from '~/lib/useNewsFeed';

export const News = () => {
  const { articles, loading, requestFailed, retry } = useNewsFeed();
  const [linkFailed, setLinkFailed] = useState(false);

  function openUrl(url: string) {
    setLinkFailed(false);
    void Linking.openURL(url).catch(() => setLinkFailed(true));
  }

  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.heading}>
        Notícias
      </Text>
      {loading && (
        <ActivityIndicator accessibilityLabel="Carregando notícias" color={Colors.brandBlue} />
      )}
      {requestFailed && (
        <View style={styles.status}>
          <Text accessibilityLiveRegion="polite" style={styles.details}>
            Não foi possível carregar as notícias.
          </Text>
          {Platform.OS !== 'web' && (
            <Pressable accessibilityRole="button" onPress={retry}>
              <Text style={styles.action}>Tentar novamente</Text>
            </Pressable>
          )}
        </View>
      )}
      {linkFailed && (
        <Text accessibilityLiveRegion="polite" style={styles.details}>
          Não foi possível abrir o link.
        </Text>
      )}
      {articles.map((article) => (
        <Pressable
          key={article.url}
          accessibilityRole="link"
          onPress={() => openUrl(article.url)}
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
          {article.imageUrl && (
            <Image source={{ uri: article.imageUrl }} style={styles.cover} resizeMode="cover" />
          )}
          <View style={styles.cardBody}>
            <Text style={styles.details}>
              {[article.category, article.date].filter(Boolean).join(' · ')}
            </Text>
            <Text style={styles.title}>{article.title}</Text>
          </View>
        </Pressable>
      ))}
      <Pressable accessibilityRole="link" onPress={() => openUrl(newsUrl)}>
        <Text style={styles.action}>Ver todas as notícias no site</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.brandBlue,
  },
  status: {
    gap: 8,
  },
  card: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.75,
  },
  cover: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: Colors.surfaceMuted,
  },
  cardBody: {
    padding: 16,
    gap: 6,
  },
  details: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  title: {
    color: Colors.text,
    fontSize: 19,
    fontWeight: 'bold',
  },
  action: {
    color: Colors.brandBlue,
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 10,
  },
});

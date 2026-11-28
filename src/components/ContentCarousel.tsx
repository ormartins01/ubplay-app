import { useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Colors } from '~/constants/colors';

type CarouselItem = {
  title: string;
  url: string;
  imageUrl?: string;
  date?: string;
};

type Props = {
  title: string;
  items: CarouselItem[];
  onViewAll: () => void;
};

const gutter = 16;
const cardGap = 10;

export const ContentCarousel = ({ title, items, onViewAll }: Props) => {
  const { width } = useWindowDimensions();
  const cardWidth = Math.min(180, (width - 2 * gutter - cardGap) / 2);
  const [linkFailed, setLinkFailed] = useState(false);

  function openItem(url: string) {
    setLinkFailed(false);
    void Linking.openURL(url).catch(() => setLinkFailed(true));
  }

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.heading}>
          {title}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={'Ver todos em ' + title}
          onPress={onViewAll}>
          <Text style={styles.action}>Ver todos</Text>
        </Pressable>
      </View>
      <ScrollView
        horizontal
        contentContainerStyle={styles.track}
        snapToInterval={cardWidth + cardGap}
        decelerationRate="fast">
        {items.map((item) => (
          <Pressable
            key={item.url}
            accessibilityRole="link"
            accessibilityLabel={item.title}
            onPress={() => openItem(item.url)}
            style={({ pressed }) => [styles.card, { width: cardWidth }, pressed && styles.pressed]}>
            {item.imageUrl ? (
              <Image source={{ uri: item.imageUrl }} style={styles.cover} resizeMode="cover" />
            ) : (
              <View style={styles.cover} />
            )}
            <View style={styles.cardBody}>
              {item.date && <Text style={styles.details}>{item.date}</Text>}
              <Text numberOfLines={3} style={styles.title}>
                {item.title}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
      {linkFailed && (
        <Text accessibilityLiveRegion="polite" style={styles.error}>
          Não foi possível abrir o link.
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  section: { width: '100%', gap: 8 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: gutter,
  },
  heading: { flexShrink: 1, fontSize: 22, fontWeight: 'bold', color: Colors.brandBlue },
  action: { paddingVertical: 8, fontSize: 14, fontWeight: '600', color: Colors.brandBlue },
  track: { paddingHorizontal: gutter, gap: cardGap },
  card: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.75 },
  cover: { width: '100%', aspectRatio: 16 / 9, backgroundColor: Colors.surfaceMuted },
  cardBody: { padding: 10, gap: 4 },
  details: { fontSize: 13, color: Colors.textMuted },
  title: { fontSize: 15, fontWeight: 'bold', color: Colors.text },
  error: { paddingHorizontal: gutter, color: Colors.textMuted },
});

import { useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '~/constants/colors';
import programs from '~/data/programs.json';

export const Programs = () => {
  const [failedUrl, setFailedUrl] = useState<string>();

  async function openProgram(url: string) {
    setFailedUrl(undefined);
    try {
      await Linking.openURL(url);
    } catch {
      setFailedUrl(url);
    }
  }

  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.heading}>
        Programas
      </Text>
      {programs.map(({ title, imageUrl, url }) => (
        <View key={url}>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={title}
            onPress={() => void openProgram(url)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
            <Image source={{ uri: imageUrl }} style={styles.cover} resizeMode="cover" />
            <Text style={styles.title}>{title}</Text>
          </Pressable>
          {failedUrl === url && (
            <Text accessibilityLiveRegion="polite" style={styles.error}>
              Não foi possível abrir a página do programa.
            </Text>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    padding: 16,
    gap: 16,
  },
  heading: {
    color: Colors.brandBlue,
    fontSize: 28,
    fontWeight: 'bold',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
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
    width: 144,
    aspectRatio: 16 / 9,
    backgroundColor: Colors.surfaceMuted,
  },
  title: {
    flex: 1,
    padding: 12,
    color: Colors.text,
    fontSize: 17,
    fontWeight: 'bold',
  },
  error: {
    marginTop: 8,
    color: Colors.textMuted,
    fontSize: 14,
  },
});

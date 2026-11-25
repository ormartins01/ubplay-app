import { Dimensions, Image, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Colors } from '~/constants/colors';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const BANNER_HEIGHT = screenHeight / 10;
const BANNER_MARGIN = 6;
const BANNER_WIDTH = screenWidth - BANNER_MARGIN * 6;

export const StaticBanner = () => {
  const handleWhatsGroup = () => {
    Linking.openURL('https://chat.whatsapp.com/H4onMSqfQRsFB2i51l1j4t?mode=wwt');
  };

  return (
    <View style={styles.imageContainer}>
      <TouchableOpacity style={styles.bannerCard} activeOpacity={0.8} onPress={handleWhatsGroup}>
        <Image
          source={{
            uri: 'https://www.ubplay.com.br/wp-content/uploads/sites/67/2026/05/banner-grupo-whats-768x197.jpg',
          }}
          style={styles.bannerImage}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    height: BANNER_HEIGHT,
    justifyContent: 'center',
  },
  bannerCard: {
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    shadowColor: Colors.shadow,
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
});

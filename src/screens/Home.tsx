import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '~/constants/colors';
import { BannerCarousel } from '~/components/BannerCarousel';
import { StaticBanner } from '~/components/StaticBanner';
import NewVideoPlayer from '~/components/NewVideoPlayer';

export const Home = () => {
    return (
        <View style={styles.screenContainer}>
            <BannerCarousel />
            <StaticBanner />
            <NewVideoPlayer />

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
        gap: 10,
        justifyContent: 'center',
        alignItems: 'center',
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


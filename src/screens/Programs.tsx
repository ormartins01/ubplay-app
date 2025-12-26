import { Text, View, StyleSheet } from "react-native";
import { Colors } from '~/constants/colors';

export const Programs = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to UbPlay!</Text>
            <Text style={styles.text}>This is your Programs app content.</Text>
            <Text style={styles.text}>Explore more features in the app!</Text>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.white,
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


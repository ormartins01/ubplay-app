import { Text, View, StyleSheet } from "react-native";

export const Home = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to UbPlay!</Text>
            <Text style={styles.description}>This is your Home app content.</Text>
            <Text style={styles.description}>Explore more features in the app!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffffff',
        marginBottom: 48,
        padding: 24,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2563eb',
    },
    description: {
        fontSize: 16,
        color: '#4b5563',
        marginTop: 8,
    },
});


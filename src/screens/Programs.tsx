import { Text, View, StyleSheet } from "react-native";

export const Programs = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to UbPlay!</Text>
            <Text style={styles.subtitle}>This is your Programs app content.</Text>
            <Text style={styles.subtitle}>Explore more features in the app!</Text>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
        marginBottom: 48, // mb-12
        padding: 24, // p-6
        borderRadius: 8, // rounded-lg
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5, // shadow-md
    },
    title: {
        fontSize: 18, // text-lg
        fontWeight: 'bold',
        color: '#2563eb', // text-ubplay-blue
    },
    subtitle: {
        fontSize: 16, // text-base
        color: '#4b5563', // text-gray-600
        marginTop: 8, // mt-2
    },
});


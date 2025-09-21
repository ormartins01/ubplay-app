import { Image, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import UBLogoName from "../../assets/ubplay-logo-name-2.png";
import Ionicons from '@expo/vector-icons/Ionicons';

export const HeaderMenu = () => {
    return (
        <View style={styles.container}>
            <Image
                source={UBLogoName}
                style={styles.logo}
                resizeMode="contain"
            />

            <TouchableOpacity
                onPress={() => {
                    console.log("Clicou para fechar o modal.");
                }}
            >
                <Ionicons name="settings-sharp" size={28} color="white" />
            </TouchableOpacity>

        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1e3a8a', // bg-ubplay-blue-dark
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        width: '100%',
        paddingTop: 48, // pt-12
        paddingBottom: 16, // pb-4
        paddingHorizontal: 32, // px-8
    },
    logo: {
        height: 48, // h-12
        width: 112, // w-28
    },
});


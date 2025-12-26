import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import UBLogoName from "../../assets/ubplay-logo-name-2.png";
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from '~/constants/colors';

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
        backgroundColor: Colors.ubplayBlueDark,
        width: '100%',
        paddingTop: 48,
        paddingBottom: 16,
        paddingHorizontal: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    logo: {
        height: 48,
        width: 112,
    },
});


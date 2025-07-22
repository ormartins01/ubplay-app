import { Image, Text, TouchableOpacity, View } from "react-native";
import UBLogoName from "../../assets/ubplay-logo-name-2.png";
import Ionicons from '@expo/vector-icons/Ionicons';

export const HeaderMenu = () => {
    return (
        <View className="flex flex-row justify-between items-center bg-ubplay-blue-dark shadow-md w-full pt-12 pb-4 px-8">
            <Image
                source={UBLogoName}
                className="h-12 w-28"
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


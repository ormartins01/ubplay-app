import { Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export const FooterMenu = () => {
    return (
        <View className="flex-row justify-around items-center bg-ubplay-green py-2 px-2 border-t border-gray-300 pb-4">
            <TouchableOpacity className="flex-1 items-center py-2">
                <Ionicons name="home" size={24} color="white" />
                <Text className="text-white text-xs font-bold mt-1">Início</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center py-2">
                <Ionicons name="play-circle" size={24} color="white" />
                <Text className="text-white text-xs font-bold mt-1">Ao Vivo</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center py-2">
                <MaterialCommunityIcons name="television-classic" size={28} color="white" />
                <Text className="text-white text-xs font-bold mt-1">Programas</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center py-2">
                <Ionicons name="calendar" size={24} color="white" />
                <Text className="text-white text-xs font-bold mt-1">Grade</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 items-center py-2">
                <Ionicons name="person" size={24} color="white" />
                <Text className="text-white text-xs font-bold mt-1">Perfil</Text>
            </TouchableOpacity>
        </View>
    );
}


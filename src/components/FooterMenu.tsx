import { Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useAppContext } from "~/context/AppContext";

export const FooterMenu = () => {

    const { isHome, setIsHome, isLive, setIsLive, isGrid, setIsGrid, isPrograms, setIsPrograms, isNews, setIsNews } = useAppContext();

    const handleSetHome = () => {
        setIsHome(true);
        setIsLive(false);
        setIsPrograms(false);
        setIsGrid(false);
        setIsNews(false);
    };

    const handleSetNews = () => {
        setIsHome(false);
        setIsLive(false);
        setIsPrograms(false);
        setIsGrid(false);
        setIsNews(true);
    }

    const handleSetLive = () => {
        setIsHome(false);
        setIsGrid(false);
        setIsLive(true);
        setIsPrograms(false);
        setIsNews(false);
    };

    const handleSetPrograms = () => {
        setIsHome(false);
        setIsNews(false);
        setIsLive(false);
        setIsPrograms(true);
        setIsGrid(false);
    };

    const handleSetGrid = () => {
        setIsHome(false);
        setIsLive(false);
        setIsPrograms(false);
        setIsNews(false);
        setIsGrid(true);
    };


    return (
        <View className="flex-row justify-around items-center bg-ubplay-green py-2 px-2 border-t border-gray-300 pb-4">
            <TouchableOpacity
                onPress={() => handleSetHome()}
                className="flex-1 items-center py-2">
                <Ionicons name="home" size={24} color="white" />
                <Text className="text-white text-xs font-bold mt-1">Início</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetNews()}
                className="flex-1 items-center py-2">
                <Ionicons name="newspaper" size={24} color="white" style={{
                    fontWeight: isHome ? "bold" : "normal",
                    color: isHome ? "#00178c" : "white",
                }} />
                <Text className="text-white text-xs font-bold mt-1" style={{
                    fontWeight: isHome ? "bold" : "normal",
                    color: isHome ? "#00178c" : "white",
                }} >Notícias</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetLive()}
                className="flex-1 items-center py-2">
                <Ionicons name="play-circle" size={24} color="white" style={{
                    fontWeight: isLive ? "bold" : "normal",
                    color: isLive ? "white" : "--ubplay-blue",
                }} />
                <Text className="text-white text-xs font-bold mt-1">Ao Vivo</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetPrograms()}
                className="flex-1 items-center py-2">
                <MaterialCommunityIcons name="television-classic" size={28} color="white" style={{
                    fontWeight: isPrograms ? "bold" : "normal",
                    color: isPrograms ? "white" : "--ubplay-blue",
                }} />
                <Text className="text-white text-xs font-bold mt-1">Programas</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetGrid()}
                className="flex-1 items-center py-2">

                <Ionicons name="calendar" size={24} color="white"
                    style={{
                        fontWeight: isHome ? "bold" : "normal",
                        color: isHome ? "--ubplay-blue" : "white",
                    }}
                />
                <Text className="text-white text-xs font-bold mt-1"
                    style={{
                        fontWeight: isHome ? "bold" : "normal",
                        color: isHome ? "white" : "gray",
                    }}
                >Grade</Text>
            </TouchableOpacity>

        </View>
    );
}


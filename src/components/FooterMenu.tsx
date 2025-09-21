import { Text, View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useAppContext } from "../context/AppContext";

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
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => handleSetHome()}
                style={styles.button}>
                <Ionicons name="home" size={24} color="white" style={{
                    fontWeight: isHome ? "bold" : "normal",
                    color: isHome ? "white" : "#e1e1e1",
                }} />
                <Text style={[styles.text, {
                    fontWeight: isHome ? "bold" : "normal",
                    color: isHome ? "white" : "#e1e1e1",
                }]}>Início</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetNews()}
                style={styles.button}>
                <Ionicons name="newspaper" size={24} color="white" style={{
                    color: isNews ? "white" : "#e1e1e1",
                }} />
                <Text style={[styles.text, {
                    fontWeight: isNews ? "bold" : "normal",
                    color: isNews ? "white" : "#e1e1e1",
                }]} >Notícias</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetLive()}
                style={styles.button}>
                <Ionicons name="play-circle" size={24} color="white" style={{
                    fontWeight: isLive ? "bold" : "normal",
                    color: isLive ? "white" : "#e1e1e1",
                }} />
                <Text style={[styles.text, {
                    fontWeight: isLive ? "bold" : "normal",
                    color: isLive ? "white" : "#e1e1e1",
                }]}>Ao Vivo</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetPrograms()}
                style={styles.button}>
                <MaterialCommunityIcons name="television-classic" size={28} color="white" style={{
                    fontWeight: isPrograms ? "bold" : "normal",
                    color: isPrograms ? "white" : "#e1e1e1",
                }} />
                <Text style={[styles.text, {
                    fontWeight: isPrograms ? "bold" : "normal",
                    color: isPrograms ? "white" : "#e1e1e1",
                }]}>Programas</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetGrid()}
                style={styles.button}>

                <Ionicons name="calendar" size={24} color="white"
                    style={{
                        fontWeight: isGrid ? "bold" : "normal",
                        color: isGrid ? "white" : "#e1e1e1",
                    }}
                />
                <Text style={[styles.text, {
                    fontWeight: isGrid ? "bold" : "normal",
                    color: isGrid ? "white" : "#e1e1e1",
                }]}
                >Grade</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#28a745', // ubplay-green equivalent
        paddingVertical: 8,
        paddingHorizontal: 8,
        borderTopWidth: 1,
        borderTopColor: '#d1d5db', // gray-300 equivalent
        paddingBottom: 16,
    },
    button: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 8,
    },
    text: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 4,
    },
});


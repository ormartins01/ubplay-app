import { Text, View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useAppContext } from "~/context/AppContext";
import { Colors } from '~/constants/colors';

export const FooterMenu = () => {

    const { isHome, isLive, isGrid, isPrograms, isNews, navigateToScreen } = useAppContext();

    const handleSetHome = () => {
        navigateToScreen('home');
    };

    const handleSetNews = () => {
        navigateToScreen('news');
    }

    const handleSetLive = () => {
        navigateToScreen('live');
    };

    const handleSetPrograms = () => {
        navigateToScreen('programs');
    };

    const handleSetGrid = () => {
        navigateToScreen('grid');
    };


    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => handleSetHome()}
                style={styles.button}>
                <Ionicons name="home" size={24} color={isHome ? "white" : "#e1e1e1"} />
                <Text style={[styles.buttonText, { fontWeight: isHome ? "bold" : "normal", color: isHome ? "white" : "#e1e1e1" }]}>Início</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetNews()}
                style={styles.button}>
                <Ionicons name="newspaper" size={24} color={isNews ? "white" : "#e1e1e1"} />
                <Text style={[styles.buttonText, { fontWeight: isNews ? "bold" : "normal", color: isNews ? "white" : "#e1e1e1" }]}>Notícias</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetLive()}
                style={styles.button}>
                <Ionicons name="play-circle" size={24} color={isLive ? "white" : "#e1e1e1"} />
                <Text style={[styles.buttonText, { fontWeight: isLive ? "bold" : "normal", color: isLive ? "white" : "#e1e1e1" }]}>Ao Vivo</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetPrograms()}
                style={styles.button}>
                <MaterialCommunityIcons name="television-classic" size={28} color={isPrograms ? "white" : "#e1e1e1"} />
                <Text style={[styles.buttonText, { fontWeight: isPrograms ? "bold" : "normal", color: isPrograms ? "white" : "#e1e1e1" }]}>Programas</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => handleSetGrid()}
                style={styles.button}>
                <Ionicons name="calendar" size={24} color={isGrid ? "white" : "#e1e1e1"} />
                <Text style={[styles.buttonText, { fontWeight: isGrid ? "bold" : "normal", color: isGrid ? "white" : "#e1e1e1" }]}>Grade</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: Colors.ubplayGreen,
        paddingVertical: 8,
        paddingHorizontal: 8,
        paddingBottom: 16,
        borderTopWidth: 1,
        borderTopColor: Colors.gray300,
    },
    button: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 4,
    },
});


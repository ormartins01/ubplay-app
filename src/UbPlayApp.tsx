import { ScrollView, View } from "react-native";
import { ColorPalette } from "./components/ColorPalette";

export const UbPlayApp = () => {
    return (
        <ScrollView >
            <View className="flex-1 items-center justify-center bg-white">
                <ColorPalette />
            </View>
        </ScrollView>

    );
}


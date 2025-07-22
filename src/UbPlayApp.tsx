import { Text, View } from "react-native";

export const UbPlayApp = () => {
    return (
        <View className="flex items-center justify-center bg-white mb-12 p-6 rounded-lg shadow-md">
            <Text className="text-lg font-bold text-ubplay-blue">Welcome to UbPlay!</Text>
            <Text className="text-base text-gray-600 mt-2">This is your app content.</Text>
        </View>

    );
}


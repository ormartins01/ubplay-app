import { View, ScrollView, Text } from 'react-native';
import { FooterMenu } from './FooterMenu';
import { HeaderMenu } from './HeaderMenu';

export const ScreenContent = () => {
  return (
    <View className='flex-1'>
      <HeaderMenu />

      <ScrollView className='flex-1 bg-gray-50' contentContainerStyle={{ flexGrow: 1 }}>
        <View className='flex-1 p-4'>
          <View className='flex-1 justify-center items-center'>
            <View className='bg-white p-6 rounded-lg shadow-md mb-4'>
              <Text className="text-2xl font-bold text-ubplay-blue mb-2">Bem-vindo ao UBPlay!</Text>
              <Text className="text-base text-gray-600">Este é o conteúdo principal do aplicativo.</Text>
            </View>

            {Array.from({ length: 10 }, (_, i) => (
              <View key={i} className='bg-white p-4 rounded-lg shadow-sm mb-3 w-full'>
                <Text className="text-lg font-semibold text-ubplay-blue">Item {i + 1}</Text>
                <Text className="text-gray-600">Conteúdo de exemplo para demonstrar o scroll.</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <FooterMenu />
    </View>
  );
};


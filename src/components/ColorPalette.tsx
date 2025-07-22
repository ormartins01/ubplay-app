import React from 'react';
import { View, Text } from 'react-native';

interface ColorCardProps {
  colorName: string;
  colorClass: string;
  description?: string;
}

const ColorCard: React.FC<ColorCardProps> = ({ colorName, colorClass, description }) => (
  <View className={`p-4 rounded-lg ${colorClass} mb-2`}>
    <Text className="text-white font-bold">{colorName}</Text>
    {description && <Text className="text-white/80 text-sm">{description}</Text>}
  </View>
);

export const ColorPalette: React.FC = () => {
  return (
    <View className="p-4 pt-16 pb-5 bg-background">
      <Text className="text-2xl font-bold text-foreground mb-6">Paleta de Cores UBPlay</Text>
      
      {/* Cores Principais do UBPlay */}
      <View className="mb-6">
        <Text className="text-lg font-semibold text-foreground mb-3">Cores Principais</Text>
        <ColorCard 
          colorName="UBPlay Blue" 
          colorClass="bg-ubplay-blue" 
          description="Cor principal azul"
        />
        <ColorCard 
          colorName="UBPlay Blue Dark" 
          colorClass="bg-ubplay-blue-dark" 
          description="Azul mais escuro"
        />
        <ColorCard 
          colorName="UBPlay Green" 
          colorClass="bg-ubplay-green" 
          description="Verde principal"
        />
        <ColorCard 
          colorName="UBPlay Green Light" 
          colorClass="bg-ubplay-green-light" 
          description="Verde claro"
        />
        <ColorCard 
          colorName="UBPlay Purple" 
          colorClass="bg-ubplay-purple" 
          description="Roxo principal"
        />
        <ColorCard 
          colorName="UBPlay Purple Light" 
          colorClass="bg-ubplay-purple-light" 
          description="Roxo claro"
        />
        <ColorCard 
          colorName="UBPlay Orange" 
          colorClass="bg-ubplay-orange" 
          description="Laranja principal"
        />
        <ColorCard 
          colorName="UBPlay Orange Light" 
          colorClass="bg-ubplay-orange-light" 
          description="Laranja claro"
        />
        <ColorCard 
          colorName="UBPlay Red" 
          colorClass="bg-ubplay-red" 
          description="Vermelho principal"
        />
        <ColorCard 
          colorName="UBPlay Yellow" 
          colorClass="bg-ubplay-yellow" 
          description="Amarelo principal"
        />
      </View>

      {/* Cores de Estado */}
      <View className="mb-6">
        <Text className="text-lg font-semibold text-foreground mb-3">Cores de Estado</Text>
        <ColorCard 
          colorName="Success" 
          colorClass="bg-success" 
          description="Para ações de sucesso"
        />
        <ColorCard 
          colorName="Warning" 
          colorClass="bg-warning" 
          description="Para avisos importantes"
        />
        <ColorCard 
          colorName="Info" 
          colorClass="bg-info" 
          description="Para informações"
        />
        <ColorCard 
          colorName="Error" 
          colorClass="bg-error" 
          description="Para erros e ações destrutivas"
        />
      </View>

      {/* Cores do Sistema */}
      <View>
        <Text className="text-lg font-semibold text-foreground mb-3">Cores do Sistema</Text>
        <ColorCard 
          colorName="Primary" 
          colorClass="bg-primary" 
          description="Cor primária do tema"
        />
        <ColorCard 
          colorName="Secondary" 
          colorClass="bg-secondary text-secondary-foreground" 
          description="Cor secundária"
        />
        <ColorCard 
          colorName="Accent" 
          colorClass="bg-accent text-accent-foreground" 
          description="Cor de destaque"
        />
        <ColorCard 
          colorName="Muted" 
          colorClass="bg-muted text-muted-foreground" 
          description="Cor para elementos menos importantes"
        />
      </View>
    </View>
  );
};

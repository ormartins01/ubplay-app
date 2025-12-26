import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '~/constants/colors';

interface ColorCardProps {
  colorName: string;
  backgroundColor: string;
  description?: string;
}

const ColorCard: React.FC<ColorCardProps> = ({ colorName, backgroundColor, description }) => (
  <View style={[styles.card, { backgroundColor }]}>
    <Text style={styles.cardTitle}>{colorName}</Text>
    {description && <Text style={styles.cardDescription}>{description}</Text>}
  </View>
);

export const ColorPalette: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Paleta de Cores UBPlay</Text>
      
      {/* Cores Principais do UBPlay */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cores Principais</Text>
        <ColorCard 
          colorName="UBPlay Blue" 
          backgroundColor={Colors.ubplayBlue}
          description="Cor principal azul"
        />
        <ColorCard 
          colorName="UBPlay Blue Dark" 
          backgroundColor={Colors.ubplayBlueDark}
          description="Azul mais escuro"
        />
        <ColorCard 
          colorName="UBPlay Green" 
          backgroundColor={Colors.ubplayGreen}
          description="Verde principal"
        />
        <ColorCard 
          colorName="UBPlay Green Light" 
          backgroundColor={Colors.ubplayGreenLight}
          description="Verde claro"
        />
        <ColorCard 
          colorName="UBPlay Purple" 
          backgroundColor={Colors.ubplayPurple}
          description="Roxo principal"
        />
        <ColorCard 
          colorName="UBPlay Purple Light" 
          backgroundColor={Colors.ubplayPurpleLight}
          description="Roxo claro"
        />
        <ColorCard 
          colorName="UBPlay Orange" 
          backgroundColor={Colors.ubplayOrange}
          description="Laranja principal"
        />
        <ColorCard 
          colorName="UBPlay Orange Light" 
          backgroundColor={Colors.ubplayOrangeLight}
          description="Laranja claro"
        />
        <ColorCard 
          colorName="UBPlay Red" 
          backgroundColor={Colors.ubplayRed}
          description="Vermelho principal"
        />
        <ColorCard 
          colorName="UBPlay Yellow" 
          backgroundColor={Colors.ubplayYellow}
          description="Amarelo principal"
        />
      </View>

      {/* Cores de Estado */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cores de Estado</Text>
        <ColorCard 
          colorName="Success" 
          backgroundColor={Colors.success}
          description="Para ações de sucesso"
        />
        <ColorCard 
          colorName="Warning" 
          backgroundColor={Colors.warning}
          description="Para avisos importantes"
        />
        <ColorCard 
          colorName="Info" 
          backgroundColor={Colors.info}
          description="Para informações"
        />
        <ColorCard 
          colorName="Error" 
          backgroundColor={Colors.error}
          description="Para erros e ações destrutivas"
        />
      </View>

      {/* Cores do Sistema */}
      <View>
        <Text style={styles.sectionTitle}>Cores do Sistema</Text>
        <ColorCard 
          colorName="Primary" 
          backgroundColor={Colors.ubplayBlue}
          description="Cor primária do tema"
        />
        <ColorCard 
          colorName="Secondary" 
          backgroundColor={Colors.ubplayGreen}
          description="Cor secundária"
        />
        <ColorCard 
          colorName="Accent" 
          backgroundColor={Colors.ubplayPurple}
          description="Cor de destaque"
        />
        <ColorCard 
          colorName="Muted" 
          backgroundColor={Colors.gray400}
          description="Cor para elementos menos importantes"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 64,
    paddingBottom: 20,
    backgroundColor: Colors.white,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 12,
  },
  card: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  cardTitle: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  cardDescription: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
});

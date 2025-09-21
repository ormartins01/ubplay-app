import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ColorCardProps {
  colorName: string;
  backgroundColor: string;
  description?: string;
}

const ColorCard: React.FC<ColorCardProps> = ({ colorName, backgroundColor, description }) => (
  <View style={[styles.colorCard, { backgroundColor }]}>
    <Text style={styles.colorName}>{colorName}</Text>
    {description && <Text style={styles.colorDescription}>{description}</Text>}
  </View>
);

export const ColorPalette: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Paleta de Cores UBPlay</Text>
      
      {/* Cores Principais do UBPlay */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cores Principais</Text>
        <ColorCard 
          colorName="UBPlay Blue" 
          backgroundColor="#2563eb" 
          description="Cor principal azul"
        />
        <ColorCard 
          colorName="UBPlay Blue Dark" 
          backgroundColor="#1e3a8a" 
          description="Azul mais escuro"
        />
        <ColorCard 
          colorName="UBPlay Green" 
          backgroundColor="#28a745" 
          description="Verde principal"
        />
        <ColorCard 
          colorName="UBPlay Green Light" 
          backgroundColor="#34d399" 
          description="Verde claro"
        />
        <ColorCard 
          colorName="UBPlay Purple" 
          backgroundColor="#8b5cf6" 
          description="Roxo principal"
        />
        <ColorCard 
          colorName="UBPlay Purple Light" 
          backgroundColor="#c4b5fd" 
          description="Roxo claro"
        />
        <ColorCard 
          colorName="UBPlay Orange" 
          backgroundColor="#ea580c" 
          description="Laranja principal"
        />
        <ColorCard 
          colorName="UBPlay Orange Light" 
          backgroundColor="#fed7aa" 
          description="Laranja claro"
        />
        <ColorCard 
          colorName="UBPlay Red" 
          backgroundColor="#dc3545" 
          description="Vermelho principal"
        />
        <ColorCard 
          colorName="UBPlay Yellow" 
          backgroundColor="#fbbf24" 
          description="Amarelo principal"
        />
      </View>

      {/* Cores de Estado */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cores de Estado</Text>
        <ColorCard 
          colorName="Success" 
          backgroundColor="#10b981" 
          description="Para ações de sucesso"
        />
        <ColorCard 
          colorName="Warning" 
          backgroundColor="#f59e0b" 
          description="Para avisos importantes"
        />
        <ColorCard 
          colorName="Info" 
          backgroundColor="#3b82f6" 
          description="Para informações"
        />
        <ColorCard 
          colorName="Error" 
          backgroundColor="#ef4444" 
          description="Para erros e ações destrutivas"
        />
      </View>

      {/* Cores do Sistema */}
      <View>
        <Text style={styles.sectionTitle}>Cores do Sistema</Text>
        <ColorCard 
          colorName="Primary" 
          backgroundColor="#2563eb" 
          description="Cor primária do tema"
        />
        <ColorCard 
          colorName="Secondary" 
          backgroundColor="#64748b" 
          description="Cor secundária"
        />
        <ColorCard 
          colorName="Accent" 
          backgroundColor="#8b5cf6" 
          description="Cor de destaque"
        />
        <ColorCard 
          colorName="Muted" 
          backgroundColor="#f1f5f9" 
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
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
  },
  colorCard: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  colorName: {
    color: 'white',
    fontWeight: 'bold',
  },
  colorDescription: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
});

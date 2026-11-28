import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '~/constants/colors';

const swatches = [
  { label: 'Azul UB Play', color: Colors.brandBlue, text: Colors.surface },
  { label: 'Verde-lima UB Play', color: Colors.brandLime, text: Colors.brandBlue },
  { label: 'Fundo do app', color: Colors.background, text: Colors.text },
  { label: 'Cartões', color: Colors.surface, text: Colors.text },
  { label: 'No ar', color: Colors.liveSurface, text: Colors.liveText },
];

export const ColorPalette = () => (
  <View style={styles.container}>
    <Text accessibilityRole="header" style={styles.heading}>
      Paleta da UB Play
    </Text>
    {swatches.map(({ label, color, text }) => (
      <View key={label} style={[styles.swatch, { backgroundColor: color }]}>
        <Text style={{ color: text }}>
          {label} · {color}
        </Text>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: { backgroundColor: Colors.background, padding: 16, gap: 8 },
  heading: { color: Colors.brandBlue, fontSize: 20, fontWeight: 'bold' },
  swatch: { borderWidth: 1, borderColor: Colors.border, borderRadius: 8, padding: 12 },
});

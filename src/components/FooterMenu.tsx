import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '~/constants/colors';
import { useAppContext } from '~/context/AppContext';

const tabs = [
  { screen: 'home', label: 'Início', icon: 'home' },
  { screen: 'news', label: 'Notícias', icon: 'newspaper' },
  { screen: 'live', label: 'Ao Vivo', icon: 'play-circle' },
  { screen: 'programs', label: 'Programas', icon: 'television-classic' },
  { screen: 'grid', label: 'Grade', icon: 'calendar' },
] as const;

export const FooterMenu = () => {
  const { currentScreen, navigateToScreen } = useAppContext();

  return (
    <View style={styles.container}>
      {tabs.map(({ screen, label, icon }) => {
        const selected = currentScreen === screen;
        const iconColor = selected ? Colors.brandLime : Colors.navigationInactive;
        const textColor = selected ? Colors.surface : Colors.navigationInactive;

        return (
          <TouchableOpacity
            key={screen}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => navigateToScreen(screen)}
            style={[styles.button, selected && styles.selectedButton]}>
            {icon === 'television-classic' ? (
              <MaterialCommunityIcons name={icon} size={28} color={iconColor} />
            ) : (
              <Ionicons name={icon} size={24} color={iconColor} />
            )}
            <Text
              style={[
                styles.buttonText,
                { color: textColor, fontWeight: selected ? 'bold' : 'normal' },
              ]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: Colors.brandBlue,
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 8,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.navigationSelected,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  selectedButton: {
    backgroundColor: Colors.navigationSelected,
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 12,
    marginTop: 4,
  },
});

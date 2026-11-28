import { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import UBLogoName from '../../assets/ubplay-logo-name-2.png';
import { Colors } from '~/constants/colors';
import { useAppContext } from '~/context/AppContext';

const settingsOptions = [
  { screen: 'privacy', label: 'Política de privacidade', icon: 'shield-checkmark-outline' },
  { screen: 'social', label: 'Redes sociais', icon: 'share-social-outline' },
] as const;

export const HeaderMenu = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { currentScreen, navigateToScreen } = useAppContext();
  const closeSettings = () => setSettingsOpen(false);

  return (
    <View style={styles.container}>
      <Image source={UBLogoName} style={styles.logo} resizeMode="contain" />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Configurações"
        accessibilityState={{ expanded: settingsOpen }}
        hitSlop={10}
        onPress={() => setSettingsOpen(true)}>
        <Ionicons name="settings-sharp" size={28} color={Colors.brandLime} />
      </Pressable>

      <Modal transparent visible={settingsOpen} onRequestClose={closeSettings}>
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} accessible={false} onPress={closeSettings} />
          <View style={styles.menu} accessibilityViewIsModal>
            <View style={styles.menuHeader}>
              <Text accessibilityRole="header" style={styles.menuTitle}>
                Configurações
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Fechar configurações"
                hitSlop={8}
                onPress={closeSettings}>
                <Ionicons name="close" size={24} color={Colors.text} />
              </Pressable>
            </View>
            {settingsOptions.map(({ screen, label, icon }) => (
              <Pressable
                key={screen}
                accessibilityRole="button"
                style={styles.option}
                onPress={() => {
                  closeSettings();
                  if (currentScreen !== screen) navigateToScreen(screen);
                }}>
                <Ionicons name={icon} size={22} color={Colors.brandBlue} />
                <Text style={styles.optionText}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.brandBlue,
    width: '100%',
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 32,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logo: { height: 48, width: 112 },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: Colors.modalBackdrop,
  },
  menu: {
    width: '100%',
    maxWidth: 360,
    padding: 16,
    borderRadius: 12,
    backgroundColor: Colors.surface,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  menuTitle: { flexShrink: 1, color: Colors.text, fontSize: 20, fontWeight: 'bold' },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, marginTop: 8 },
  optionText: { flexShrink: 1, color: Colors.brandBlue, fontSize: 16, fontWeight: '600' },
});

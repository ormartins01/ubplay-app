import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from '~/constants/colors';
import { useAppContext } from '~/context/AppContext';

const groups = [
  {
    heading: 'Acompanhe a UB Play TV',
    links: [
      {
        label: 'Instagram',
        detail: '@ubplaytv',
        icon: 'logo-instagram',
        url: 'https://www.instagram.com/ubplaytv/',
      },
      {
        label: 'YouTube',
        detail: '@ubplaytv',
        icon: 'logo-youtube',
        url: 'https://www.youtube.com/@ubplaytv',
      },
      {
        label: 'TikTok',
        detail: '@ubplaytv',
        icon: 'logo-tiktok',
        url: 'https://www.tiktok.com/@ubplaytv',
      },
      {
        label: 'Site oficial',
        detail: 'ubplay.com.br',
        icon: 'globe-outline',
        url: 'https://www.ubplay.com.br/',
      },
    ],
  },
  {
    heading: 'Contato',
    links: [
      {
        label: 'Telefone',
        detail: '(42) 3135-5355',
        icon: 'call-outline',
        url: 'tel:+554231355355',
      },
      {
        label: 'WhatsApp',
        detail: '(42) 99129-8080',
        icon: 'logo-whatsapp',
        url: 'https://wa.me/5542991298080',
      },
      {
        label: 'E-mail',
        detail: 'jornalismo@ubplay.com.br',
        icon: 'mail-outline',
        url: 'mailto:jornalismo@ubplay.com.br',
      },
    ],
  },
] as const;

export const Social = () => {
  const { previousScreen, navigateToScreen } = useAppContext();
  const [failedUrl, setFailedUrl] = useState<string>();

  function openLink(url: string) {
    setFailedUrl(undefined);
    void Linking.openURL(url).catch(() => setFailedUrl(url));
  }

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        style={styles.back}
        onPress={() => navigateToScreen(previousScreen ?? 'home')}>
        <Ionicons name="arrow-back" size={20} color={Colors.brandBlue} />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>

      <Text accessibilityRole="header" style={styles.title}>
        Redes sociais
      </Text>
      {groups.map(({ heading, links }) => (
        <View key={heading} style={styles.group}>
          <Text accessibilityRole="header" style={styles.heading}>
            {heading}
          </Text>
          {links.map(({ label, detail, icon, url }) => (
            <View key={url}>
              <Pressable accessibilityRole="link" onPress={() => openLink(url)} style={styles.row}>
                <Ionicons name={icon} size={22} color={Colors.brandBlue} />
                <View style={styles.info}>
                  <Text style={styles.label}>{label}</Text>
                  <Text style={styles.detail}>{detail}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
              </Pressable>
              {failedUrl === url && (
                <Text accessibilityLiveRegion="polite" style={styles.detail}>
                  Não foi possível abrir o link.
                </Text>
              )}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: 16, gap: 16 },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    minHeight: 44,
  },
  backText: { color: Colors.brandBlue, fontSize: 16, fontWeight: '600' },
  title: { color: Colors.brandBlue, fontSize: 28, fontWeight: 'bold' },
  group: { gap: 8 },
  heading: { color: Colors.text, fontSize: 18, fontWeight: 'bold' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  info: { flex: 1, gap: 2 },
  label: { color: Colors.text, fontSize: 16, fontWeight: '600' },
  detail: { color: Colors.textMuted, fontSize: 14 },
});

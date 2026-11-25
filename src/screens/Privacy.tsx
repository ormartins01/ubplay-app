import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from '~/constants/colors';
import { useAppContext } from '~/context/AppContext';

const policyUrl = 'https://rtisoluctions.com.br/terms/privacy-ubplaytv.html';
const contactEmail = 'contato@ubplay.com.br';

const sections = [
  {
    title: 'Dados pessoais',
    body: 'Segundo a política, o aplicativo funciona sem cadastro ou login e não coleta, armazena ou transmite dados pessoais diretamente. Também não solicita nome, endereço, telefone, e-mail ou senha.',
  },
  {
    title: 'Bibliotecas de terceiros',
    body: 'As bibliotecas podem coletar diagnósticos anônimos, como registros de falhas, métricas de desempenho e informações gerais sobre o dispositivo e o sistema operacional. A política informa que esses dados são usados para corrigir problemas e melhorar o aplicativo.',
  },
  {
    title: 'Compartilhamento',
    body: 'A política informa que dados pessoais não são vendidos ou repassados a terceiros para publicidade, marketing ou comercialização.',
  },
  {
    title: 'Segurança',
    body: 'O documento informa que transmissões e grade de programação usam conexões seguras e que os diagnósticos seguem os requisitos de criptografia da plataforma.',
  },
  {
    title: 'Atualizações',
    body: 'A política pode mudar para acompanhar alterações legais ou técnicas. Consulte o documento oficial para ler a versão publicada.',
  },
];

export const Privacy = () => {
  const { previousScreen, navigateToScreen } = useAppContext();
  const [linkFailed, setLinkFailed] = useState(false);

  function openLink(url: string) {
    setLinkFailed(false);
    void Linking.openURL(url).catch(() => setLinkFailed(true));
  }

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        style={styles.back}
        onPress={() => navigateToScreen(previousScreen ?? 'home')}>
        <Ionicons name="arrow-back" size={20} color={Colors.brandBlue} />
        <Text style={styles.link}>Voltar</Text>
      </Pressable>

      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.title}>
          Política de privacidade
        </Text>
        <Text style={styles.body}>
          Resumo da política da UB Play TV sobre privacidade e proteção de dados.
        </Text>
        <Text style={styles.updated}>Última atualização do documento: 16 de março de 2026.</Text>
      </View>

      {sections.map(({ title, body }) => (
        <View key={title} style={styles.section}>
          <Text accessibilityRole="header" style={styles.heading}>
            {title}
          </Text>
          <Text style={styles.body}>{body}</Text>
        </View>
      ))}

      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.heading}>
          Contato
        </Text>
        <Text style={styles.body}>
          Para dúvidas sobre privacidade, entre em contato com a UB Play TV.
        </Text>
        <Pressable accessibilityRole="link" onPress={() => openLink('mailto:' + contactEmail)}>
          <Text style={styles.link}>{contactEmail}</Text>
        </Pressable>
      </View>

      <Pressable accessibilityRole="link" onPress={() => openLink(policyUrl)}>
        <Text style={styles.link}>Ler a política completa</Text>
      </Pressable>
      {linkFailed && (
        <Text accessibilityLiveRegion="polite" style={styles.body}>
          Não foi possível abrir o link.
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: 16, gap: 20 },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    minHeight: 44,
  },
  section: { gap: 6 },
  title: { color: Colors.brandBlue, fontSize: 28, fontWeight: 'bold' },
  heading: { color: Colors.text, fontSize: 18, fontWeight: 'bold' },
  body: { color: Colors.text, fontSize: 16, lineHeight: 24 },
  updated: { color: Colors.textMuted, fontSize: 14 },
  link: { color: Colors.brandBlue, fontSize: 16, fontWeight: '600', paddingVertical: 8 },
});

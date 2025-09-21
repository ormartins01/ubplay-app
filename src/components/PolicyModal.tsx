import React from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAppContext } from "../context/AppContext";
import CloseIcon from "../../assets/close-icon.png";
import { Divisor } from "./Divisor";

export const PolicyModal = () => {
  const { setIsModalOpen } = useAppContext();

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => {
            setIsModalOpen(false);
          }}
          style={styles.closeButton}
        >
          <Image source={CloseIcon} style={styles.closeIcon} />
        </TouchableOpacity>
        <Text style={styles.title}>
          Política de Privacidade e Proteção de Dados do Usuário - Porto Alegre 24h
          TV
        </Text>

        <Text style={styles.text}>
          Na TVCI, estamos comprometidos com a proteção da
          privacidade e dos dados pessoais dos nossos usuários. Esta política foi
          elaborada de acordo com a Lei Geral de Proteção de Dados (LGPD - Lei nº
          13.709/2018) e tem como objetivo esclarecer como lidamos com
          informações pessoais.
        </Text>

        <Text style={styles.sectionTitle}>1. Coleta de Dados Pessoais</Text>
        <Text style={styles.text}>
          A TVCI valoriza a privacidade de seus usuários e, por
          isso,{" "}
          <Text style={{ fontWeight: "bold" }}>
            não coleta quaisquer dados pessoais
          </Text>{" "}
          sem o consentimento expresso e informado. Não solicitamos informações
          como nome, endereço, telefone, e-mail ou qualquer outro dado que possa
          identificar o usuário.
        </Text>

        <Text style={styles.sectionTitle}>2. Utilização de Dados</Text>
        <Text style={styles.text}>
          Como não coletamos dados pessoais dos nossos usuários, também não
          utilizamos ou processamos informações para fins de marketing,
          análises, ou personalização de serviços. Qualquer navegação ou
          interação com nossos serviços online é feita de forma{" "}
          <Text style={{ fontWeight: "bold" }}>anônima</Text>.
        </Text>

        <Text style={styles.sectionTitle}>3. Cookies e Tecnologias de Rastreamento</Text>
        <Text style={styles.text}>
          A TVCI adota uma política de{" "}
          <Text style={{ fontWeight: "bold" }}>não utilização de cookies</Text> ou
          outras tecnologias de rastreamento que possam identificar ou monitorar
          o comportamento do usuário. Quaisquer cookies necessários para a
          operação do site são puramente técnicos, visando apenas a otimização
          do funcionamento da plataforma.
        </Text>

        <Text style={styles.sectionTitle}>4. Compartilhamento de Dados</Text>
        <Text style={styles.text}>
          Como não coletamos dados pessoais, não compartilhamos informações com
          terceiros. Em situações excepcionais, se houver a necessidade de
          coleta de dados por parte de serviços de terceiros, o usuário será
          previamente informado e o consentimento será solicitado.
        </Text>

        <Text style={styles.sectionTitle}>5. Direitos dos Usuários</Text>
        <Text style={styles.text}>
          De acordo com a LGPD, os usuários têm o direito de:
        </Text>
        <Text style={styles.listItem}>
          • Saber se seus dados estão sendo coletados;
        </Text>
        <Text style={styles.listItem}>
          • Solicitar a exclusão de quaisquer dados que possam, eventualmente,
          ser coletados com consentimento;
        </Text>
        <Text style={styles.listItem}>
          • Retirar o consentimento a qualquer momento.
        </Text>

        <Text style={styles.text}>
          No entanto, como nossa política é de{" "}
          <Text style={{ fontWeight: "bold" }}>não coleta de dados pessoais</Text>
          , tais solicitações geralmente não serão aplicáveis no contexto da TVCI.
        </Text>

        <Text style={styles.sectionTitle}>6. Segurança da Informação</Text>
        <Text style={styles.text}>
          Embora não coletemos dados pessoais, implementamos práticas rigorosas
          de segurança para garantir a proteção de quaisquer informações
          técnicas coletadas, como dados de desempenho e acesso técnico ao site,
          que são utilizados apenas para garantir a estabilidade da nossa
          plataforma.
        </Text>

        <Text style={styles.sectionTitle}>7. Alterações na Política de Privacidade</Text>
        <Text style={styles.text}>
          Esta política pode ser alterada de tempos em tempos para garantir a
          conformidade com a legislação e para refletir mudanças nos nossos
          processos. Qualquer alteração significativa será devidamente
          comunicada aos nossos usuários.
        </Text>

        <Text style={styles.sectionTitle}>8. Contato</Text>
        <Text style={styles.text}>
          Caso o usuário tenha dúvidas sobre esta política ou queira obter mais
          informações, entre em contato com nossa equipe de suporte:
          <Text
            style={styles.link}
            onPress={() => Linking.openURL("mailto:contato@tvci.com.br")}
          >
            contato@tvci.com.br
          </Text>
          .
        </Text>

        <Divisor />

        <Text style={styles.title}>
          Política de Não Coleta de Dados do Usuário
        </Text>
        <Text style={[styles.text, { marginBottom: 20 }]}>
          TVCI adota uma política clara e transparente de{" "}
          <Text style={{ fontWeight: "bold" }}>
            não coleta de dados pessoais
          </Text>{" "}
          de seus usuários. Isso significa que:
        </Text>
        <Text style={styles.listItem}>
          • Não realizamos a coleta de informações de identificação pessoal;
        </Text>
        <Text style={styles.listItem}>
          • Não monitoramos ou registramos o comportamento dos usuários em nossa
          plataforma;
        </Text>
        <Text style={styles.listItem}>
          • Não utilizamos cookies ou outras tecnologias para coleta de dados
          comportamentais.
        </Text>

        <Text style={styles.text}>
          Nosso compromisso é garantir que nossos serviços sejam acessíveis de
          forma anônima e respeitem a privacidade total dos nossos usuários.
          Essa postura é parte do nosso esforço contínuo para estar em
          conformidade com a LGPD e respeitar o direito à privacidade.
        </Text>

        <Text style={styles.text}>
          A TVCI - CNPJ: 01.871.985/0001-93
        </Text>
        <Text style={styles.text}>
          Última atualização: 17 de agosto de 2025.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1, // Ocupa a tela toda
    backgroundColor: "#ffffff", // Fundo branco
    padding: 16, // Espaçamento interno
    marginBottom: 64, // Espaço para o modal não cobrir conteúdo
  },
  container: {
    flexDirection: "column", // flex-col
    backgroundColor: "#ffffff", // bg-gray-100
    padding: 16, // p-4
    margin: 16, // m-4
    borderRadius: 8, // rounded-lg
    borderWidth: 1, // border
    borderColor: "#E5E7EB", // border-gray-200
  },
  closeButton: {
    flexDirection: "row", // flex-row
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    padding: 8, // p-2
    backgroundColor: "#1F2937", // bg-gray-700
    borderRadius: 8, // rounded-lg
    alignSelf: "flex-end", // Alinha ao canto direito
  },
  closeIcon: {
    width: 20, // w-5
    height: 20, // h-5
    tintColor: "#ffffff", // Ícone branco
  },
  title: {
    fontSize: 20, // text-xl
    fontWeight: "bold", // font-bold
    color: "#06080a", // text-gray-900
    marginTop: 20, // mt-5
    textAlign: "center", // text-center
  },
  text: {
    textAlign: "justify", // text-justify
    fontSize: 16, // text-sm
    color: "#080b0f", // text-gray-900
    paddingTop: 16, // pt-4
  },
  sectionTitle: {
    fontSize: 16, // text-lg
    fontWeight: "600", // font-semibold
    color: "#1F2937", // text-gray-900
    marginTop: 20, // mt-5
  },
  listItem: {
    color: "#1F2937", // text-gray-900
    marginBottom: 8, // mb-2
  },
  link: {
    color: "#3B82F6", // text-blue-500
    textDecorationLine: "underline",
    fontSize: 18,
  },
  footer: {
    fontSize: 14, // text-base
    fontWeight: "500", // font-medium
    color: "#6B7280", // text-gray-500
    textAlign: "center", // text-center
    marginTop: 16, // mt-4
  },
});

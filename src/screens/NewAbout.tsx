import React from "react";
import { View, Text, Image, FlatList, ScrollView, StyleSheet, TouchableOpacity, Linking } from "react-native";
import { Channels } from "../database/channels_db";
import { useAppContext } from "../context/AppContext";
import { PolicyModal } from "../components/PolicyModal";

export default function NewAbout() {

    const { setIsModalOpen, isModalOpen } = useAppContext();

    return (
        <>
            {isModalOpen ? (
                <PolicyModal />
            ) : (
                <FlatList
                    contentContainerStyle={{ paddingBottom: 60 }}
                    data={Channels}
                    keyExtractor={(item, index) => index.toString()}
                    ListHeaderComponent={
                        <View style={styles.container}>
                            <Text style={styles.title}>Sobre a TVCI</Text>
                            <Text style={styles.text}>
                                A TV Comunicações Interativas (TVCI) leva informação aos moradores
                                do litoral paranaense há mais de 15 anos. Com sede em Paranaguá,
                                retransmissoras em Matinhos, Guaratuba e Pontal do Paraná, além de
                                amplificadores de sinal em Antonina e Morretes, a emissora se
                                consolidou como referência regional. {"\n\n"}
                                A cobertura do sinal da TVCI está disponível nos seguintes canais
                                digitais:
                            </Text>
                        </View>
                    }
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
                            <View>
                                <Text style={styles.cardTitle}>Canal {item.number}</Text>
                                <Text style={styles.cardText}>{item.city}</Text>
                            </View>
                        </View>
                    )}
                    ListFooterComponent={
                        <View style={styles.container}>
                            <Text style={styles.text}>
                                Com a recente expansão, a TVCI também chega à Curitiba e região
                                metropolitana pelos canais 27 SD e Net Claro 527 HD, ampliando seu
                                alcance para conquistar e fidelizar o público da capital. {"\n\n"}
                                Atualmente, a direção investe em conteúdos de interesse universal,
                                capazes de agradar tanto o público do litoral quanto da região
                                metropolitana de Curitiba e do interior do Paraná.
                            </Text>
                            <Text style={styles.text}>
                                Para saber mais sobre a programação da TVCI,
                                novidades e interagir conosco, acesse nosso site{" "}
                                <Text
                                    style={styles.link}
                                    onPress={() => Linking.openURL("https://www.tvci.com.br")}
                                >
                                    www.tvci.com.br
                                </Text>
                                {" "}ou entre em contato pelo email{" "}
                                <Text
                                    style={styles.link}
                                    onPress={() => Linking.openURL("mailto:contato@tvci.com.br")}
                                >
                                    contato@tvci.com.br.
                                </Text>
                            </Text>
                            <TouchableOpacity
                                onPress={() => {
                                    setIsModalOpen(true);
                                    console.log("Clicou para abrir o modal.");
                                }}
                            >
                                <Text style={styles.link}>
                                    Políticas de uso e de privacidade.
                                </Text>
                            </TouchableOpacity>
                        </View>
                    }
                />
            )}
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 12,
    },
    text: {
        fontSize: 16,
        lineHeight: 22,
        marginBottom: 20,
        textAlign: "justify",

    },
    card: {
        backgroundColor: "#f9f9f9",
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        marginHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardImage: {
        width: 86,
        height: 50,
        borderRadius: 8,
        marginRight: 12,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
    },
    cardText: {
        fontSize: 14,
        textAlign: "justify",
        color: "#666",
    },
    link: {
        color: "#0a488a",
        textDecorationLine: "underline",
    },
});
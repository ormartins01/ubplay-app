import React from "react";
import { Text, View, StyleSheet } from "react-native";


export const Now = () => {

  return (
    <View style={styles.container}>
      <Text style={styles.description}>A TVCI é uma emissora com sede em Paranaguá, no litoral do Paraná. Além dos municípios da Região, ela tem sinal aberto também em Fazenda Rio Grande, Curitiba e Ponta Grossa.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB", // bg-gray-50
    paddingTop: 16, // pt-4
    width: "100%",
  },
  title: {
    textAlign: "left",
    fontSize: 24, // text-2xl
    fontWeight: "600", // font-semibold
    width: "90%",
    color: "#1F2937", // text-gray-800
  },
  time: {
    textAlign: "left",
    fontSize: 16, // text-base
    fontWeight: "600", // font-semibold
    width: "90%",
    color: "#9CA3AF", // text-gray-400
  },
  description: {
    textAlign: "justify",
    fontSize: 15, // text-lg
    fontWeight: "400", // font-normal
    width: "90%",
    marginTop: 8, // mt-2
    color: "#111827", // text-gray-900
  },
});

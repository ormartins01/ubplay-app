import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { Divisor } from "../components/Divisor";
import { Now } from "../components/Now";
import NewVideoPlayer from "../components/NewVideoPlayer";
import * as Burnt from "burnt";


export const FirstScreen = () => {

  Burnt.toast({
    duration: 8,
    haptic: "success",
    title: "Puxe o vídeo para atualizar o player!",
    from: "top",
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ao vivo</Text>
      <NewVideoPlayer />
      <Divisor />
      <Now />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column", // flex-col
    justifyContent: "space-around", // justify-around
    alignItems: "center", // items-center
    backgroundColor: "#F9FAFB", // bg-gray-50
    paddingTop: 16, // pt-4
    width: "100%", // w-full
    height: "100%", // h-full
  },
  title: {
    textAlign: "center", // text-center
    fontSize: 24, // text-2xl
    fontWeight: "600", // font-semibold
  },
});

import NetInfo, { NetInfoState } from "@react-native-community/netinfo";
import { useAppContext } from "../context/AppContext";
import { FirstScreen } from "./FirstScreen";
import React, { useEffect, useState, useRef } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { FooterMenu } from "../components/FooterMenu";
import { Header } from "../components/Header";
import * as Burnt from "burnt";
import { News } from "./News";
import { Programation } from "./Programation";
import NewAbout from "./NewAbout";
import { PolicyModal } from "../components/PolicyModal";

export const Home = () => {
  const [key, setKey] = useState(0);
  const hasInitialized = useRef(false);
  const { isHome, isGrid, isLive, isNews, isPrograms, isAboutUs, isModalOpen } = useAppContext();

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    NetInfo.fetch().then((state: NetInfoState) => {
      if (!state.isConnected) {
        Burnt.toast({
          duration: 2,
          haptic: "warning",
          title: "Você está offline!",
          from: "bottom",
        });
      } else if (state.type === "cellular") {
        Burnt.toast({
          duration: 1,
          haptic: "error",
          title: "Você está usando dados móveis!",
          from: "bottom",
        });
        setKey((prevKey) => prevKey + 1);
      } else if (state.type === "wifi") {
        Burnt.toast({
          duration: 1,
          haptic: "success",
          title: "Você está conectado a uma rede wifi!",
          from: "bottom",
        });
      }
    });
  }, []);



  return (
    <View style={styles.container}>
      <Header />
      {isFirst && (
        <ScrollView style={styles.scrollView}>
          <FirstScreen key={key} />
        </ScrollView>
      )}
      {isProgramation && <Programation />}
      {isNews && <News />}
      {isAboutUs && <NewAbout />}
      <FooterMenu />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB", // bg-gray-50
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
  },
  scrollView: {
    flex: 1,
    width: "100%",
  },
});

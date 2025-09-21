import React from "react";
import { ActivityIndicator, Text, TouchableOpacity, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";
import { useAppContext } from "../context/AppContext";

export const LastNews = () => {
  const { setIsFirst, setIsNews } = useAppContext();

  const handleNews = () => {
    setIsFirst(false);
    setIsNews(true);
  };

  const runFirst = `
    document.querySelector('header').style.display = 'none';
    document.querySelector('.site-footer').style.display = 'none';
    document.querySelector('.programs').style.display = 'none';
    document.querySelector('.footer').style.display = 'none';
    document.querySelector('.wp-image-27046').style.display = 'none';
    document.querySelector('#videojs').style.display = 'none';
    true; // note: this is required, or you'll sometimes get silent failures
  `;

  return (
    <TouchableOpacity onPress={handleNews} style={styles.container}>
      <Text style={styles.title}>Últimas notícias.</Text>
      <WebView
        startInLoadingState={true}
        renderLoading={() => (
          <ActivityIndicator
            color="#0a488a"
            size="large"
            style={styles.loadingIndicator}
          />
        )}
        injectedJavaScript={runFirst}
        source={{ uri: "https://tvci.com.br/" }}
        style={styles.webView}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 256, // h-64
    flexDirection: "column", // flex-col
    justifyContent: "space-between", // justify-items-stretch
    width: "100%", // w-full
    paddingVertical: 16, // py-4
  },
  title: {
    fontWeight: "bold", // font-bold
    fontSize: 20, // text-xl
    textAlign: "center", // text-center
    paddingBottom: 8, // pb-2
  },
  loadingIndicator: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  webView: {
    flex: 1,
    height: "100%",
    marginTop: -58, // mt-[-58px]
  },
});

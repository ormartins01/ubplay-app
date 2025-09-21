import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { useAppContext } from "../context/AppContext";

export const Navbar = () => {
  const {
    isFirst,
    setIsFirst,
    isAboutUs,
    isNews,
    setIsNews,
    setIsAboutUs,
    isProgramation,
    setIsProgramation,
  } = useAppContext();

  const handleHome = () => {
    setIsFirst(true);
    setIsNews(false);
    setIsProgramation(false);
    setIsAboutUs(false);
  };

  const handleNews = () => {
    setIsFirst(false);
    setIsNews(true);
    setIsProgramation(false);
    setIsAboutUs(false);
  };

  const handleProgramation = () => {
    setIsFirst(false);
    setIsNews(false);
    setIsProgramation(true);
    setIsAboutUs(false);
  };

  const handleAboutUs = () => {
    setIsFirst(false);
    setIsNews(false);
    setIsProgramation(false);
    setIsAboutUs(true);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleHome} style={styles.button}>
        <Text
          style={[
            styles.text,
            isFirst ? styles.activeText : styles.inactiveText,
          ]}
        >
          Home
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleProgramation} style={styles.button}>
        <Text
          style={[
            styles.text,
            isProgramation ? styles.activeText : styles.inactiveText,
          ]}
        >
          Programação
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleAboutUs} style={styles.button}>
        <Text
          style={[
            styles.text,
            isAboutUs ? styles.activeText : styles.inactiveText,
          ]}
        >
          Sobre
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row", // flex-row
    justifyContent: "center", // justify-center
    backgroundColor: "#0a488a", // bg-[#0a488a]
    width: "100%", // w-full
    paddingVertical: 8, // py-2
    gap: 16, // gap-x-4
  },
  button: {
    padding: 8, // p-1
  },
  text: {
    fontSize: 16, // text-base
  },
  activeText: {
    fontWeight: "bold", // font-bold
    color: "white", // text-white
  },
  inactiveText: {
    fontWeight: "normal", // font-normal
    color: "gray", // text-gray-900
  },
});

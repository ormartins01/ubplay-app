import logoTvci from "../../assets/ubplay-logo-name.png";
import { Image, TouchableOpacity, View, StyleSheet } from "react-native";
import { Navbar } from "./NavBar";

export const Header = () => {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <TouchableOpacity>
          <Image style={styles.logo} source={logoTvci} />
        </TouchableOpacity>
      </View>
      <Navbar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0a488a",
    width: "100%",
    height: 146,
    flexDirection: "column",
    },
  logoContainer: {
    flex: 2,
    width: "100%",
    height: 76,
    flexDirection: "row",
    paddingTop: 56,
    paddingBottom: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 150,
    height: 42,

  },
});

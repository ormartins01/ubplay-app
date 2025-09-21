import { Image, Text, View, StyleSheet } from "react-native";
import { Program } from "../database/programs_db";

type ProgramProps = {
  program: Program;
};

import { ImageSourcePropType } from "react-native";

export const Card = ({ program }: ProgramProps) => {
  return (
    <View style={styles.card}>
      <Image
        source={program.image as ImageSourcePropType}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{program.name}</Text>
        <Text style={styles.time}>
          {program.start} - {program.end}
        </Text>
        <Text style={styles.description}>{program.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16, // mb-4
    padding: 16, // p-4
    borderWidth: 1, // border
    borderColor: "#E5E7EB", // border-gray-200
    borderRadius: 12, // rounded-lg
    width: "100%", // w-full
    backgroundColor: "#FFFFFF", // bg-white
    shadowColor: "#000", // sombra
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // sombra no Android
    alignItems: "center", // centralizar conteúdo
  },
  image: {
    width: "100%", // w-full
    height: 200, // h-50
    borderRadius: 12, // rounded-lg
    resizeMode: "cover", // object-cover
    marginBottom: 16, // mb-4
  },
  content: {
    alignItems: "center", // centralizar texto
  },
  title: {
    fontWeight: "bold", // font-bold
    fontSize: 22, // text-2xl
    textAlign: "center", // text-center
    marginBottom: 8, // mb-2
  },
  time: {
    fontWeight: "normal", // font-normal
    fontSize: 16, // text-base
    textAlign: "center", // text-center
    color: "#6B7280", // text-gray-600
    marginBottom: 8, // mb-2
  },
  description: {
    fontSize: 16, // text-base
    textAlign: "center", // text-center
    color: "#4B5563", // text-gray-700
  },
});

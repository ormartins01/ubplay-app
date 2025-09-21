import React, { useState } from "react";
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Programs } from "../database/programs_db";

const numberToDay = (num: number) => {
  switch (num) {
    case 0:
      return "Dom";
    case 1:
      return "Seg";
    case 2:
      return "Ter";
    case 3:
      return "Qua";
    case 4:
      return "Qui";
    case 5:
      return "Sex";
    case 6:
      return "Sab";
    default:
      return "";
  }
};

const getCurrentDay = () => {
  const now = new Date();
  const brasiliaOffset = -3; // Horário de Brasília (UTC-3)
  const utcHours = now.getUTCHours();
  const brasiliaHours = (utcHours + brasiliaOffset + 24) % 24; // Ajusta para o horário de Brasília
  const adjustedDate = new Date(now);
  adjustedDate.setHours(brasiliaHours);
  const localDay = adjustedDate.getDay();
  return localDay;
};

export const Programation = () => {
  const [selectedDay, setSelectedDay] = useState<number>(getCurrentDay());

  const FilteredPrograms = Programs.filter((program) =>
    program.days.includes(selectedDay)
  );

  const daysOfWeek = [0, 1, 2, 3, 4, 5, 6]; // Domingo a Sábado

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.navBar}>
        {daysOfWeek.map((day) => (
          <TouchableOpacity
            key={day}
            style={[
              styles.navItem,
              selectedDay === day && styles.navItemSelected,
            ]}
            onPress={() => setSelectedDay(day)}
          >
            <Text
              style={[
                styles.navText,
                selectedDay === day && styles.navTextSelected,
              ]}
            >
              {numberToDay(day)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.programContainer}>
          {FilteredPrograms.map((program, index) => (
            <View key={index} style={styles.programCard}>
              <Image
                source={program.image as ImageSourcePropType}
                style={styles.programImage}
              />
              <View style={styles.programHeader}>
                <Text style={styles.programTitle}>{program.name}</Text>
                <Text style={styles.programTime}>
                  {program.start} - {program.end}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    marginTop: 16, // mt-2
  },
  navBar: {
    flexDirection: "row", // flex-row
    justifyContent: "space-around", // justify-between
    alignItems: "center", // items-center
    backgroundColor: "#F3F4F6", // bg-gray-100
    paddingVertical: 12, // py-3
    borderBottomWidth: 1, // border-b
    borderBottomColor: "#E5E7EB", // border-gray-200
    width: "100%", // w-full
    paddingHorizontal: 16, // px-4
  },
  navItem: {
    paddingHorizontal: 16, // px-4
    paddingVertical: 8, // py-2
    borderRadius: 8, // rounded-lg
  },
  navItemSelected: {
    backgroundColor: "#3B82F6", // bg-blue-500
  },
  navText: {
    fontSize: 14, // text-sm
    fontWeight: "500", // font-medium
    color: "#1F2937", // text-gray-900
  },
  navTextSelected: {
    color: "#FFFFFF", // text-white
  },
  programContainer: {
    alignItems: "center",
    marginTop: 8, // mt-2
    marginBottom: 64, // mb-16
  },
  programCard: {
    marginBottom: 16, // mb-4
    padding: 16, // p-4
    borderWidth: 1, // border
    borderColor: "#4B5563", // border-gray-600
    borderRadius: 8, // rounded-lg
    width: "90%", // w-[90%]
  },
  programImage: {
    width: "100%", // w-full
    height: 160, // h-40
    resizeMode: "cover", // object-fill
    borderRadius: 8, // rounded
    marginBottom: -8, // mb-[-8px]
  },
  programHeader: {
    flexDirection: "row", // flex-row
    justifyContent: "space-between", // justify-between
    alignItems: "center", // items-center
  },
  programTitle: {
    fontWeight: "bold", // font-bold
    fontSize: 20, // text-xl
    textAlign: "left", // text-left
    paddingTop: 20, // pt-5
    color: "#1F2937", // text-gray-900
  },
  programTime: {
    fontWeight: "normal", // font-normal
    fontSize: 16, // text-base
    textAlign: "left", // text-left
    paddingTop: 20, // pt-5
    color: "#6B7280", // text-gray-500
  },
  programDays: {
    flexDirection: "row", // flex-row
    alignItems: "center", // items-center
    gap: 8, // gap-x-2
    marginTop: 8, // mt-2
    marginBottom: -6, // mb-[-6px]
  },
  dayBadge: {
    flexDirection: "row", // flex-row
    height: "100%", // h-full
    width: 20, // w-5
    justifyContent: "center", // justify-center
    alignItems: "center", // items-center
    textAlign: "center", // text-center
    fontWeight: "300", // font-light
    fontSize: 12, // text-xs
    color: "#1F2937", // text-gray-900
    borderWidth: 1, // border
    borderColor: "#4B5563", // border-gray-600
    borderRadius: 16, // rounded-xl
    paddingTop: 2, // pt-[2px]
  },
});

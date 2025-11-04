import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from "react-native";
import { BarChart } from "react-native-chart-kit";
import Colors from "@/constants/Colors";

const moods = [
  { emoji: "😊", label: "Vui vẻ" },
  { emoji: "😐", label: "Bình thường" },
  { emoji: "😔", label: "Buồn" },
  { emoji: "😤", label: "Tức giận" },
  { emoji: "😴", label: "Mệt mỏi" },
];

// Dữ liệu demo lịch sử
const moodHistory = [
  { date: "01/11", emoji: "😊", label: "Vui vẻ" },
  { date: "02/11", emoji: "😔", label: "Buồn" },
  { date: "03/11", emoji: "😐", label: "Bình thường" },
  { date: "04/11", emoji: "😊", label: "Vui vẻ" },
  { date: "05/11", emoji: "😴", label: "Mệt mỏi" },
  { date: "06/11", emoji: "😊", label: "Vui vẻ" },
  { date: "07/11", emoji: "😐", label: "Bình thường" },
];

export default function HomeScreen() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const screenWidth = Dimensions.get("window").width - 48; // padding 24 + 24

  // Chuẩn bị dữ liệu cho biểu đồ tuần
  const chartData = {
    labels: moodHistory.map((item) => item.date),
    datasets: [
      {
        data: moodHistory.map((item) => {
          switch (item.label) {
            case "Vui vẻ":
              return 5;
            case "Bình thường":
              return 3;
            case "Buồn":
              return 1;
            case "Tức giận":
              return 0;
            case "Mệt mỏi":
              return 2;
            default:
              return 0;
          }
        }),
      },
    ],
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Chào Karin 💚</Text>
      <Text style={styles.subtitle}>Hôm nay bạn cảm thấy thế nào?</Text>

      {/* Mood hôm nay */}
      <View style={styles.moodContainer}>
        {moods.map((mood) => (
          <TouchableOpacity
            key={mood.label}
            style={[
              styles.moodButton,
              {
                backgroundColor:
                  selectedMood === mood.label ? Colors.mint.light : Colors.gray.light,
              },
            ]}
            onPress={() => setSelectedMood(mood.label)}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text style={styles.moodLabel}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectedMood && (
        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => alert(`Bạn đang cảm thấy ${selectedMood.toLowerCase()} 💚`)}
        >
          <Text style={styles.saveButtonText}>Lưu cảm xúc</Text>
        </TouchableOpacity>
      )}

      {/* Biểu đồ tổng quan tuần */}
      <View style={styles.chartContainer}>
        <Text style={styles.sectionTitle}>Tổng quan tuần</Text>
        <BarChart
          data={chartData}
          width={screenWidth}
          height={220}
          fromZero
          chartConfig={{
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(52, 211, 153, ${opacity})`,
            labelColor: () => "#333",
            style: {
              borderRadius: 16,
            },
          }}
          style={{
            borderRadius: 16,
            marginVertical: 8,
          }}
        />
      </View>

      {/* Lịch sử gần đây */}
      <View style={styles.historyContainer}>
        <Text style={styles.sectionTitle}>Lịch sử gần đây</Text>
        {moodHistory.map((item) => (
          <View key={item.date} style={styles.historyRow}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.historyLabel}>{item.label}</Text>
            <Text style={styles.historyDate}>{item.date}</Text>
          </View>
        ))}
      </View>

      {/* Gợi ý cải thiện */}
      <View style={styles.suggestionContainer}>
        <Text style={styles.sectionTitle}>Gợi ý cải thiện</Text>
        <Text style={styles.suggestionText}>
          Nếu cảm thấy buồn, hãy thử thiền 10 phút hoặc nghe nhạc thư giãn 🎵
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.mint.dark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray.main,
    marginBottom: 20,
  },
  moodContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  moodButton: {
    width: "30%",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  emoji: {
    fontSize: 32,
  },
  moodLabel: {
    marginTop: 8,
    fontSize: 14,
    textAlign: "center",
    color: "#333",
  },
  saveButton: {
    width: "100%",
    backgroundColor: Colors.mint.main,
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  chartContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: Colors.mint.dark,
  },
  historyContainer: {
    marginBottom: 20,
  },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray.light,
  },
  historyLabel: {
    fontSize: 16,
    flex: 1,
    marginLeft: 8,
    color: "#333",
  },
  historyDate: {
    fontSize: 14,
    color: Colors.gray.main,
  },
  suggestionContainer: {
    marginBottom: 40,
  },
  suggestionText: {
    fontSize: 16,
    color: "#333",
  },
});

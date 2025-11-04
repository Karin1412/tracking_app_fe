import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { useRouter } from "expo-router";
import Colors from "../../constants/Colors";

export default function WelcomeScreen() {
  const router = useRouter();

  // Tạo giá trị opacity ban đầu = 0
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Chạy hiệu ứng fade-in khi component mount
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000, // 1 giây
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Logo */}
      <Image
        source={require("@/assets/images/react-logo.png")}
        style={styles.logo}
      />

      {/* Tiêu đề */}
      <Text style={styles.title}>Chào mừng đến với EmoTrack 💚</Text>

      {/* Mô tả */}
      <Text style={styles.description}>
        Theo dõi cảm xúc của bạn mỗi ngày và cùng AI hiểu bản thân hơn.
      </Text>

      {/* Nút Bắt đầu */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/(auth)/sign-in")}
      >
        <Text style={styles.buttonText}>Bắt đầu ngay</Text>
      </TouchableOpacity>

      {/* Liên kết đăng ký */}
      <TouchableOpacity onPress={() => router.push("/(auth)/sign-up")}>
        <Text style={styles.linkText}>Tạo tài khoản mới</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.mint.dark,
    textAlign: "center",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#6b7280", // text-gray-500
    textAlign: "center",
    marginBottom: 32,
  },
  button: {
    width: "100%",
    backgroundColor: Colors.mint.main,
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  linkText: {
    color: "#6b7280",
    fontSize: 16,
  },
});

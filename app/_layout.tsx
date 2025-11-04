import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";

export default function RootLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // 🔹 Giả lập kiểm tra đăng nhập — mặc định chưa đăng nhập
    const checkLogin = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500)); // giả delay 0.5s
      setIsLoggedIn(false); // <--- mặc định chưa đăng nhập
      setIsLoading(false);
    };
    checkLogin();
  }, []);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#14B8A6" />
      </View>
    );
  }

  // 🔹 Nếu chưa đăng nhập => load nhóm (auth)
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen name="(auth)" />
      ) : (
        <Stack.Screen name="(tabs)" />
      )}
    </Stack>
  );
}

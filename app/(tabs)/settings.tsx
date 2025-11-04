import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router'; // <--- dùng expo-router
import Colors from '@/constants/Colors';

export default function SettingsScreen() {
  const router = useRouter(); // <--- lấy router
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const toggleNotifications = () => setNotifications(prev => !prev);

  const resetData = () => {
    Alert.alert(
      'Reset dữ liệu',
      'Bạn có chắc chắn muốn xóa tất cả dữ liệu cảm xúc không?',
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: () => console.log('Data reset!') },
      ]
    );
  };

  const logout = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất không?',
      [
        { text: 'Hủy', style: 'cancel' },
        { 
          text: 'Đăng xuất', 
          style: 'destructive', 
          onPress: () => {
            // điều hướng về màn hình đăng nhập
            router.replace('../(auth)/sign-in'); 
          } 
        },
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: Colors.gray.light }]} contentContainerStyle={{ paddingVertical: 20 }}>
      <Text style={[styles.header, { color: Colors.black }]}>Cài đặt</Text>

      <View style={styles.item}>
        <Text style={[styles.itemText, { color: Colors.black }]}>Chế độ tối</Text>
        <Switch
          value={darkMode}
          onValueChange={toggleDarkMode}
          thumbColor={darkMode ? Colors.mint.main : Colors.gray.main}
          trackColor={{ true: Colors.mint.light, false: Colors.gray.light }}
        />
      </View>

      <View style={styles.item}>
        <Text style={[styles.itemText, { color: Colors.black }]}>Thông báo</Text>
        <Switch
          value={notifications}
          onValueChange={toggleNotifications}
          thumbColor={notifications ? Colors.mint.main : Colors.gray.main}
          trackColor={{ true: Colors.mint.light, false: Colors.gray.light }}
        />
      </View>

      <TouchableOpacity style={[styles.button, { backgroundColor: Colors.gray.main }]} onPress={resetData}>
        <Text style={[styles.buttonText, { color: Colors.white }]}>Reset dữ liệu cảm xúc</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: Colors.red.main }]} onPress={logout}>
        <Text style={[styles.buttonText, { color: Colors.white }]}>Đăng xuất</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: Colors.gray.light,
  },
  itemText: { fontSize: 16 },
  button: {
    marginTop: 20,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { fontSize: 16, fontWeight: 'bold' },
});

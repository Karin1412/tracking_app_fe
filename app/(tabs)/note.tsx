import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/Colors";

type Note = {
  id: string;
  date: string;
  content: string;
};

export default function DiaryScreen() {
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", date: "2025-11-01", content: "Hôm nay mình cảm thấy vui 🌞" },
    { id: "2", date: "2025-11-02", content: "Hơi buồn vì mưa cả ngày ☔" },
    { id: "3", date: "2025-11-03", content: "Mệt mỏi nhưng vẫn hoàn thành công việc 💪" },
  ]);

  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [newNoteText, setNewNoteText] = useState("");

  const flatListRef = useRef<FlatList>(null);

  const openNote = (note: Note) => {
    setSelectedNote(note);
    setModalVisible(true);
  };

  const addNewNote = () => {
    if (!newNoteText.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      content: newNoteText.trim(),
    };

    setNotes([newNote, ...notes]);
    setNewNoteText("");

    setTimeout(() => {
      flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
    }, 100);
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            {/* FlatList note cũ */}
            <FlatList
              ref={flatListRef}
              data={notes}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.noteItem} onPress={() => openNote(item)}>
                  <Text style={styles.noteDate}>{item.date}</Text>
                  <Text style={styles.notePreview} numberOfLines={1} ellipsizeMode="tail">
                    {item.content}
                  </Text>
                </TouchableOpacity>
              )}
              contentContainerStyle={{ paddingVertical: 16 }}
            />

            {/* Input + nút thêm note mới */}
            <View style={styles.newNoteContainer}>
              <TextInput
                style={styles.newNoteInput}
                placeholder="Viết nhật ký hôm nay..."
                value={newNoteText}
                onChangeText={setNewNoteText}
              />
              <TouchableOpacity style={styles.addButton} onPress={addNewNote}>
                <Feather name="plus" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Modal xem note */}
            <Modal
              visible={modalVisible}
              animationType="slide"
              transparent={true}
              onRequestClose={() => setModalVisible(false)}
            >
              <View style={styles.modalBackground}>
                <View style={styles.modalContainer}>
                  <Text style={styles.modalDate}>{selectedNote?.date}</Text>
                  <Text style={styles.modalContent}>{selectedNote?.content}</Text>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.closeButtonText}>Đóng</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, paddingHorizontal: 16, justifyContent: "flex-end" },

  newNoteContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  newNoteInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.gray.main,
    borderRadius: 32,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  addButton: {
    marginLeft: 12,
    backgroundColor: Colors.mint.main,
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },

  noteItem: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: Colors.gray.light,
    marginBottom: 8,
  },
  noteDate: { fontWeight: "600", marginBottom: 4, color: Colors.gray.dark },
  notePreview: { color: Colors.gray.dark },

  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 16,
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
  },
  modalDate: { fontWeight: "700", marginBottom: 12, fontSize: 16 },
  modalContent: { fontSize: 16, color: Colors.gray.dark },
  closeButton: {
    marginTop: 16,
    backgroundColor: Colors.mint.main,
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: "center",
  },
  closeButtonText: { color: "#fff", fontWeight: "600" },
});

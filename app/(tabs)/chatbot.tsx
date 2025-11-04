import React, { useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

export default function EmotionChat() {
  const [messages, setMessages] = useState<{id: string, text: string, type: 'user' | 'bot'}[]>([]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now().toString(), text: input, type: 'user' };
    setMessages(prev => [userMessage, ...prev]);
    setInput('');

    try {
      const response = await fetch('http://192.168.0.197:3000/api/dialogflow/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text, sessionId: '12345' }),
      });
      const data = await response.json();
      const botMessage = { id: Date.now().toString() + '_bot', text: data.reply, type: 'bot' };
      setMessages(prev => [botMessage, ...prev]);
    } catch (err) {
      console.error(err);
      const errorMessage = { id: Date.now().toString() + '_bot', text: 'Không kết nối được server', type: 'bot' };
      setMessages(prev => [errorMessage, ...prev]);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#fff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={{ flex: 1 }}>
          <FlatList
            inverted
            data={messages}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={[styles.message, item.type === 'user' ? styles.user : styles.bot]}>
                <Text>{item.text}</Text>
              </View>
            )}
          />
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="Nhập cảm xúc..."
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Text style={{ color: '#fff' }}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  inputContainer: { 
    flexDirection: 'row', 
    padding: 10, 
    borderTopWidth: 1, 
    borderColor: '#eee', 
    backgroundColor: '#fafafa',
    alignItems: 'center',
  },
  input: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 25, 
    paddingHorizontal: 15, 
    paddingVertical: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  sendButton: { 
    backgroundColor: '#d1e7dd',
    paddingHorizontal: 18, 
    paddingVertical: 10,
    justifyContent: 'center', 
    alignItems: 'center',
    borderRadius: 25,
    marginLeft: 8,
  },
  message: { 
    padding: 10, 
    marginVertical: 5, 
    marginHorizontal: 10, 
    borderRadius: 15,
  },
  user: { 
    backgroundColor: '#d1e7dd', 
    alignSelf: 'flex-end' 
  },
  bot: { 
    backgroundColor: '#f8d7da', 
    alignSelf: 'flex-start' 
  },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import MessageHeader from './components/MessageHeader';

const ChatScreen = () => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hello!',
      fromUser: false,
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: '2',
      text: 'Hi there!',
      fromUser: true,
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      text: input,
      fromUser: true,
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    };
    setMessages(prev => [newMessage, ...prev]);
    setInput('');
  };

  const renderItem = ({ item }) => {
    const isUser = item.fromUser;

    return (
      <View
        style={[
          styles.bubbleRow,
          { justifyContent: isUser ? 'flex-end' : 'flex-start' },
        ]}
      >
        {!isUser && (
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
        )}

        {isUser ? (
          <LinearGradient
            colors={['#05a3d8ff', '#0457b1ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.messageContainer, styles.userMessage]}
          >
            <Text style={styles.userText}>{item.text}</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.messageContainer, styles.otherMessage]}>
            <Text style={styles.otherText}>{item.text}</Text>
          </View>
        )}

        {isUser && (
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
        )}
      </View>
    );
  };

  return (
    <>
    <View>
      <MessageHeader/>
    </View>
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        inverted
        contentContainerStyle={{ padding: 10 }}
      />

      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.iconButton} onPress={() => console.log('Upload pressed')}>
          <Icon name="plus" size={20} color="#007aff" />
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
        />

        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Feather name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
    </>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  messageContainer: {
    padding: 10,
    borderRadius: 12,
    marginVertical: 4,
    maxWidth: '75%',
  },
  userMessage: {
    alignSelf: 'flex-end',
  },
  otherMessage: {
    backgroundColor: '#e5e5ea',
    alignSelf: 'flex-start',
  },
  userText: {
    color: '#fff',
  },
  otherText: {
    color: '#000',
  },
  bubbleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 4,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  input: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  sendButton: {
    backgroundColor: '#007aff',
    borderRadius: 100,
    padding: 16,
    justifyContent: 'center',
    marginLeft: 8,
    transform: [{ rotate: '45deg' }],
  },
  iconButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },

});

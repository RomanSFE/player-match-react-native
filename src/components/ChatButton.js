import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const ChatButton = ({ onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.wrapper}>
    <LinearGradient
      colors={['#05a3d8ff', '#0457b1ff']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.button}
    >
      <Text style={styles.text}>Chat</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
    width: '100%',
  },
  button: {
    padding: 18,
    borderBottomRightRadius: 6,
    alignItems: 'center'
  },
  text: {
    color: '#fff',
    fontWeight: 'bold'
  }
});

export default ChatButton;

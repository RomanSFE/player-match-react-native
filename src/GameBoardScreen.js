import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const GameBoardScreen = () => {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Game Board Screen</Text>
    </View>
  );
};

export default GameBoardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
});

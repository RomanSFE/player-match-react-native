import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RankScreen = () => {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Rank Screen</Text>
    </View>
  );
};

export default RankScreen;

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

import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DetailsScreen = () => {
  const [count, setCount] = useState(0);
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Details Screen</Text>
      <Text style={styles.counter}>You clicked {count} times</Text>
      <Button title="Click Me" onPress={() => setCount(count + 1)} />
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('Details')}
      />
    </View>
  );
};

export default DetailsScreen;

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
  counter: {
    fontSize: 18,
    marginBottom: 12,
  },
});

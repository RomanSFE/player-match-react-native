import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Header = () => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
        style={styles.avatar}
      />
      <View>
        <Text style={styles.name}>Noam Penn (Panther)</Text>
        <Text style={styles.role}>a tennis player</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1c1c1e',
    padding: 12,
    alignItems: 'center'
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10
  },
  name: {
    color: '#fff',
    fontWeight: 'bold'
  },
  role: {
    color: '#ccc',
    fontSize: 12
  }
});

export default Header;

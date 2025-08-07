import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const PlayerCard = ({ image, name, title, flag, isPlaceholder }) => {
  return (
    <View style={styles.container}>
      {isPlaceholder ? (
        <View style={styles.placeholderCircle}>
          <Text style={styles.plus}>+</Text>
        </View>
      ) : (
        <View style={styles.imageContainer}>
          <View style={{borderWidth: 1, borderColor: '#05a3d8ff', borderRadius: 50, overflow: 'hidden', padding: 3}}>
            <Image source={{ uri: image }} style={styles.avatar} />
          </View>
          {flag && (
            <Image source={{ uri: flag }} style={styles.flag} />
          )}
        </View>
      )}

      <Text style={styles.name}>
        {isPlaceholder ? 'player' : name}
      </Text>
      <Text style={[styles.title, isPlaceholder && styles.placeholderTitle]}>
        {isPlaceholder ? '(nickname)' : title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    minWidth: '15%',
    maxWidth: '17%',
    marginHorizontal: 4
  },
  imageContainer: {
    position: 'relative',
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
  },
  flag: {
    position: 'absolute',
    bottom: 5,
    right: 1,
    width: 18,
    height: 12,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#fff'
  },
  placeholderCircle: {
    width: 58,
    height: 58,
    borderRadius: 28,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#05a3d8ff',
    justifyContent: 'center',
    alignItems: 'center'
  },
  plus: {
    fontSize: 22,
    color: '#05a3d8ff'
  },
  name: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center'
  },
  title: {
    fontSize: 10,
    color: '#888',
    textAlign: 'center'
  },
  placeholderTitle: {
    color: '#bbb'
  }
});

export default PlayerCard;

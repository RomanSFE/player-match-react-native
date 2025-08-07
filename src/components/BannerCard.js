import React from 'react';
import { View, Text, ImageBackground, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const BannerCard = ({ imageUrl, title, subtitle, readingTime }) => {
  return (
    <ImageBackground 
      source={
        imageUrl
          ? {uri: imageUrl}
          : require('../assets/banner.jpg')
      } 
      style={styles.container}
      imageStyle={styles.image}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>{title}</Text>
        
        <View style={styles.readingTimeContainer}>
          <Text style={styles.subtitle}>{subtitle} - </Text>
          <Text style={styles.readingTimeText}>{readingTime} </Text> 
          <MaterialIcons name="schedule" size={14} color="#fff" />
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 6,
  },
  image: {
    resizeMode: 'cover',
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 16,
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 13,
    color: '#f9f9f9',
  },
  readingTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  readingTimeText: {
    fontSize: 13,
    color: '#f9f9f9',
    marginLeft: 4,
  },
});

export default BannerCard;

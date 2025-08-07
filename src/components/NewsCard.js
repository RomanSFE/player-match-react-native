import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import EvilIcon from 'react-native-vector-icons/EvilIcons';

const NewsCard = ({ title, description, time, comments, imageUrl }) => {
  return (
    <View style={styles.container}>
      {/* Left: Text Content */}
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.description} numberOfLines={3}>{description}</Text>
        <View style={styles.metaContainer}>
          <Text style={styles.metaText}><EvilIcon name="clock" size={13} color="#007aff"/> {time}  </Text>
          <Text style={styles.metaText}><EvilIcon name="comment" size={13} color="#007aff"/> {comments} comments</Text>
        </View>
      </View>
      <Image
        source={
        imageUrl
          ? {uri: imageUrl}
          : require('../assets/banner.jpg')
        }
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 4,
    padding: 12,
    marginVertical: 8,
    shadowColor: '#858585ff',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#05a3d8ff',
  },
  description: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 4,
  },
  metaContainer: {
    flexDirection: 'row',
  },
  metaText: {
    fontSize: 12,
    color: '#666',
  },
  image: {
    width: 120,
    height: 100,
    borderRadius: 6,
  },
});

export default NewsCard;

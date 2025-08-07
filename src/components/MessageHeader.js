import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';

const MessageHeader = () => {
  const navigation = useNavigation();
  const avatars = [
    'https://randomuser.me/api/portraits/women/1.jpg',
    'https://randomuser.me/api/portraits/women/2.jpg',
    'https://randomuser.me/api/portraits/women/3.jpg',
    'https://randomuser.me/api/portraits/women/4.jpg',
  ];

  return (
    <View style={styles.headerWrapper}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
            <View style={styles.headerTitle}>
            <View style={styles.dateRow}>
            <Text style={styles.dateText}>Monday, February 23</Text>
            <Text style={styles.dot}>|</Text>
            <Text style={styles.timeLocation}>14:00 - Tel Aviv</Text>
            <Icon name="chevron-right" size={22} color="#0457b1" style={styles.arrowIcon} />
            </View>
        </View>
        </TouchableOpacity>
        <View style={styles.headerContainer}>
            <View style={styles.shareIconContainer}>
                <TouchableOpacity>
                    <Icon name="share-2" size={22} color="#444" style={styles.shareIcon} />
                </TouchableOpacity>
            </View>
            <View style={styles.contentContainer}>
                <View style={styles.avatarsRow}>
                {avatars.map((avatar, index) => (
                    <View style={{marginHorizontal: 2}} key={index}>
                        <Image
                            source={{ uri: avatar }}
                            style={[styles.avatar]}
                        />
                        <View style={styles.online}></View>
                    </View>
                ))}
                </View>
            </View>
        </View>
    </View>
  );
};

export default MessageHeader;
const styles = StyleSheet.create({
  headerWrapper: {
    backgroundColor: '#fff',
    shadowColor: '#858585ff',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
 },
  headerTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
    paddingBottom: 10,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#fff',
  },
  shareIconContainer: {
    position: 'absolute',
    left: 15,
  },
  shareIcon: {
    marginRight: 10,
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  dateText: {
    fontSize: 16,
    color: '#0457b1',
    fontWeight: '700',
  },
  dot: {
    marginHorizontal: 4,
    color: '#aaa',
  },
  online: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 4,
    backgroundColor: '#00ff00',
    borderWidth: 2,
    borderColor: '#fff',
  },
  timeLocation: {
    fontSize: 16,
    color: '#0457b1',
    fontWeight: '700'
  },
  arrowIcon: {
    marginLeft: 4,
  },
  avatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#fff',
  },
});

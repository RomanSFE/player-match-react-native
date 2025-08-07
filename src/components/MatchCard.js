import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import EvilIcon from 'react-native-vector-icons/EvilIcons';
import Feather from 'react-native-vector-icons/Feather';
import PlayerCard from './PlayerCard';
import ChatButton from './ChatButton';
import { useNavigation } from '@react-navigation/native';

const MatchCard = ({ data }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.card}>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 15}}>
        <View>
            <Text style={styles.location}>{data.location}</Text>
            <Text style={styles.time}><EvilIcon name="calendar" size={15} color="#007aff"/> {data.date}  <EvilIcon name="clock" size={15} color="#007aff"/> {data.time}  <EvilIcon name="comment" size={15} color="#007aff"/> {data.messages} messages</Text>
        </View>
        <TouchableOpacity onPress={() => console.log('Match details tapped')}>
          <EvilIcon name="share-google" size={30} color="#007aff" />
        </TouchableOpacity>
      </View>

      <View style={styles.teamsWrapper}>
        <View style={styles.teams}>
            <PlayerCard
                image={data.player1.image}
                name={data.player1.name}
                title={data.player1.title}
                flag={data.player1.flag}
            />
            <PlayerCard 
                image={data.player2.image}
                name={data.player2.name}
                title={data.player2.title}
                flag={data.player2.flag}
            />
            <Text style={{color: '#05a3d8ff', fontSize: 18}}>VS.</Text>
            <PlayerCard isPlaceholder />
            <PlayerCard isPlaceholder />
        </View>
      </View>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingLeft: 18}}>
        <View style={{width: '60%'}}>
            <Text style={styles.weather}><Feather name="database" size={15} color="#007aff"/> {data.precipitation}% Precipitation</Text>
            <Text style={styles.weather}><Feather name="cloud" size={15} color="#007aff"/> {data.weather}</Text>
        </View>
        <View style={{width: '38%', alignItems: 'flex-end'}}>
            <ChatButton onPress={() => navigation.navigate('Message')} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3,
    marginHorizontal: 15,
    marginBottom: 15,
  },
  location: {
    fontWeight: 'bold',
    color: '#05a3d8ff',
    marginBottom: 3,
  },
  time: {
    fontSize: 14,
    color: '#555',
  },
  teamsWrapper: {
    borderTopWidth: 1,
    borderColor: '#f1f1f1',
    borderBottomWidth: 1,
  },
  teams: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 15,
    alignItems: 'center'
  },
  weather: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  }
});

export default MatchCard;

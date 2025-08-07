import React from 'react';
import { ScrollView, SafeAreaView, StyleSheet } from 'react-native';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import MatchCard from './components/MatchCard';

const matchData = Array(5).fill({
  location: 'Yarkon Park, Tel Aviv | Court #2',
  date: '02/24/2023',
  time: '14:00',
  messages: 26,
  player1: {
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    name: 'Mandler T.',
    title: '(PRO)',
    flag: 'https://flagcdn.com/w320/br.png'
  },
  player2: {
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
    name: 'Oz Y.',
    title: '(The Wiz)',
    flag: 'https://flagcdn.com/w320/br.png'
  },
  precipitation: 25,
  weather: 'Weather - cloudy'
});



const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <ScrollView style={{marginBottom: 70, paddingBottom: 70}}>
        <FilterBar />
        {matchData.map((item, index) => (
          <MatchCard key={index} data={item} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  }
});

export default HomeScreen;

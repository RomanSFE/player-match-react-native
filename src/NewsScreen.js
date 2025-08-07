import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import BannerCard from './components/BannerCard';
import NewsCard from './components/NewsCard';
import Header from './components/Header';


const NewsScreen = () => {
  return (
    <>
    <Header />
    <ScrollView style={{ padding: 15, backgroundColor: '#fff' }}>
      <BannerCard
        imageUrl={null}
        title="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy"
        subtitle="Lorem Ipsum is simply"
        readingTime="4 min read"
      />
      <NewsCard
        title="News"
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy"
        time="3 hours ago"
        comments={12}
        imageUrl="https://randomuser.me/api/portraits/men/1.jpg"
      />
      <NewsCard
        title="News"
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy"
        time="3 hours ago"
        comments={12}
        imageUrl={null}
      />
    </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});

export default NewsScreen;

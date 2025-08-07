import React from 'react';
import {Dimensions, StyleSheet, Text, View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import HomeScreen from '../HomeScreen';
import NewsScreen from '../NewsScreen';
import GameBoardScreen from '../GameBoardScreen';
import RankScreen from '../RankScreen';

const Tab = createBottomTabNavigator();

const BottomTabRoute = () => {
  const height = Dimensions.get('window').height;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#f1f1f1',
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '500',
          marginTop: 6,
        },
        tabBarStyle: {
          backgroundColor: '#111111ff',
          elevation: 0,
          position: 'absolute',
          height: (height / 100) * 8,
        },
      }}>
      <Tab.Screen
        name="Register"
        component={HomeScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <View style={styles.tabItem}>
              <Text style={[styles.icon, {color: focused ? '#fff' : '#f1f1f1'}]}>
                <MaterialIcons name="sports-baseball" size={25}/>
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Game Board"
        component={GameBoardScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <View style={styles.tabItem}>
              <Text style={[styles.icon, {color: focused ? '#fff' : '#f1f1f1'}]}>
                <MaterialIcons name="calendar-month" size={25}/>
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Rank"
        component={RankScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <View style={styles.tabItem}>
              <Text style={[styles.icon, {color: focused ? '#fff' : '#f1f1f1'}]}>
                <MaterialIcons name="bar-chart" size={28}/>
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="News"
        component={NewsScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <View style={styles.tabItem}>
              <Text style={[styles.icon, {color: focused ? '#fff' : '#f1f1f1'}]}>
                <MaterialIcons name="file-copy" size={25}/>
              </Text>
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    height: 60,
  },
  icon: {
    fontSize: 24,
  },
});

export default BottomTabRoute;

import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {Platform} from 'react-native';
import BottomTabRoute from './BottomTabRoutes';
import MessageScreen from '../MessageScreen';

const Stack = createNativeStackNavigator();
const MainRoutes = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerTitle: Platform.OS === 'ios' ? '' : '',
          headerShown: false,
        }}
        name="HomeScreen"
        component={BottomTabRoute}
      />
      <Stack.Screen options={{headerShown: false}} name="Message" component={MessageScreen} />
      
    </Stack.Navigator>
  );
};

export default MainRoutes;

import * as React from 'react';
import {Platform, SafeAreaView} from 'react-native';
import {KeyboardAvoidingView} from 'react-native';
import MainRoutes from './src/routes/MainRoutes';


const MyAppMain = () => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}>
          <MainRoutes />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default MyAppMain;

import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import RootNavigator from './src/navigation/RootNavigator';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const App = () => {
  // useEffect(() => {
  //   const clearStorage = async () => {
  //     await AsyncStorage.removeItem('access');
  //     await AsyncStorage.removeItem('refresh');
  //     await AsyncStorage.removeItem('user');
  //     console.log('Auth storage cleared (DEV)');
  //   };

  //   clearStorage();
  // }, []);

  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({});

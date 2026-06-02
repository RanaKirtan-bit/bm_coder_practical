import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AuthStack from './AuthStack';
import MainStack from './MainStack';

import {AuthContext} from '../context/AuthContext';

const RootNavigator = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const token = await AsyncStorage.getItem('token');

    setIsLoggedIn(!!token);
    setLoading(false);
  };

  const signIn = () => {
    setIsLoggedIn(true);
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  if (loading) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        signIn,
        signOut,
      }}>
      <NavigationContainer>
        {isLoggedIn ? <MainStack /> : <AuthStack />}
      </NavigationContainer>
    </AuthContext.Provider>
  );
};

export default RootNavigator;
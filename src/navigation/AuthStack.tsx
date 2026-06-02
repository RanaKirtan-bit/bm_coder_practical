import React from "react";
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screens/Login/LoginScreen';
import SignupScreen from '../screens/Signup/SignupScreen';
import BottomTabs from "./BottomBar";


export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
  MainTabs: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => {
      return (
            <Stack.Navigator
                  screenOptions = {{
                        headerShown: false,
                  }}>
                  <Stack.Screen
                        name = "Login"
                        component = {LoginScreen}
                  />   
                  <Stack.Screen
                        name = "Signup"
                        component = {SignupScreen}
                  />   
                  <Stack.Screen
                        name = "MainTabs"
                        component = {BottomTabs}
                  />   
                     
                     
            </Stack.Navigator>
      )
}

export default AuthStack;
import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useAuth} from '@/context/AuthContext';
import {WelcomeScreen} from '@/screens/auth/WelcomeScreen';
import {LoginScreen} from '@/screens/auth/LoginScreen';
import {SignupScreen} from '@/screens/auth/SignupScreen';
import {UserNavigator} from './UserNavigator';
import {IndustryNavigator} from './IndustryNavigator';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  const {user, bootstrapping} = useAuth();

  if (bootstrapping) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#0E8F68" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {user ? (
        user.role === 'industry' ? (
          <Stack.Screen name="IndustryApp" component={IndustryNavigator} />
        ) : (
          <Stack.Screen name="UserApp" component={UserNavigator} />
        )
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

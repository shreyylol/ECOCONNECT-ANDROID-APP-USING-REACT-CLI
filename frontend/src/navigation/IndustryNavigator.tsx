import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {IndustryRequestsScreen} from '@/screens/industry/IndustryRequestsScreen';
import {IndustryRequestDetailScreen} from '@/screens/industry/IndustryRequestDetailScreen';
import {IndustryDashboardScreen} from '@/screens/industry/IndustryDashboardScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const RequestsStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="IndustryRequestsHome" component={IndustryRequestsScreen} />
    <Stack.Screen name="IndustryRequestDetail" component={IndustryRequestDetailScreen} />
  </Stack.Navigator>
);

export const IndustryNavigator = () => {
  return (
    <Tabs.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0E8F68',
        tabBarStyle: {height: 66, paddingBottom: 8},
        tabBarIcon: ({color}) => {
          const iconName = route.name === 'Requests' ? 'clipboard-list' : 'seedling';
          return <FontAwesome5 name={iconName} size={18} color={color} solid />;
        },
      })}>
      <Tabs.Screen name="Requests" component={RequestsStack} />
      <Tabs.Screen name="Impact" component={IndustryDashboardScreen} />
    </Tabs.Navigator>
  );
};

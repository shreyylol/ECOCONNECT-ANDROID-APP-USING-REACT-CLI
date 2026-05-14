import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {SegregationChoiceScreen} from '@/screens/user/SegregationChoiceScreen';
import {AiSegregationScreen} from '@/screens/user/AiSegregationScreen';
import {ManualWasteTypeScreen} from '@/screens/user/ManualWasteTypeScreen';
import {LocationPermissionScreen} from '@/screens/user/LocationPermissionScreen';
import {NearbyIndustriesScreen} from '@/screens/user/NearbyIndustriesScreen';
import {IndustryDetailScreen} from '@/screens/user/IndustryDetailScreen';
import {RequestTrackerScreen} from '@/screens/user/RequestTrackerScreen';
import {UserDashboardScreen} from '@/screens/user/UserDashboardScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const PickupStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="SegregationChoice" component={SegregationChoiceScreen} />
    <Stack.Screen name="AiSegregation" component={AiSegregationScreen} />
    <Stack.Screen name="ManualWasteType" component={ManualWasteTypeScreen} />
    <Stack.Screen name="LocationPermission" component={LocationPermissionScreen} />
    <Stack.Screen name="NearbyIndustries" component={NearbyIndustriesScreen} />
    <Stack.Screen name="IndustryDetail" component={IndustryDetailScreen} />
    <Stack.Screen name="RequestTracker" component={RequestTrackerScreen} />
  </Stack.Navigator>
);

export const UserNavigator = () => {
  return (
    <Tabs.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0E8F68',
        tabBarStyle: {height: 66, paddingBottom: 8},
        tabBarIcon: ({color}) => {
          const iconName = route.name === 'Pickup' ? 'truck-loading' : 'chart-line';
          return <FontAwesome5 name={iconName} size={18} color={color} solid />;
        },
      })}>
      <Tabs.Screen name="Pickup" component={PickupStack} />
      <Tabs.Screen name="Dashboard" component={UserDashboardScreen} />
    </Tabs.Navigator>
  );
};

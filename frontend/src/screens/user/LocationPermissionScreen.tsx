import React, {useEffect, useRef, useState} from 'react';
import {Alert, PermissionsAndroid, Platform} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import {Button, Text} from 'react-native-paper';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';

export const LocationPermissionScreen = ({navigation, route}: any) => {
  const [loading, setLoading] = useState(false);
  const category = route.params?.category;
  const classificationSource = route.params?.classificationSource || 'manual';
  const didAutoRequest = useRef(false);

  const requestLocation = async () => {
    try {
      setLoading(true);
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Permission needed', 'Location is required to find nearby industries.');
          return;
        }
      }

      Geolocation.getCurrentPosition(
        position => {
          navigation.navigate('NearbyIndustries', {
            category,
            classificationSource,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setLoading(false);
        },
        error => {
          setLoading(false);
          Alert.alert('Location error', error.message);
        },
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
      );
    } catch (error) {
      setLoading(false);
      Alert.alert('Permission error', 'Unable to request location access.');
    }
  };

  useEffect(() => {
    if (!didAutoRequest.current) {
      didAutoRequest.current = true;
      requestLocation();
    }
  }, []);

  return (
    <ScreenShell
      title="Share your location"
      subtitle="EcoConnect uses your live location and chosen waste type to discover nearby industries."
      animation={PAGE_ANIMATIONS.location}>
      <Text variant="bodyLarge">
        Waste type selected: <Text variant="titleMedium">{category}</Text>
      </Text>
      <Button mode="contained" loading={loading} onPress={requestLocation}>
        Retry location access
      </Button>
    </ScreenShell>
  );
};

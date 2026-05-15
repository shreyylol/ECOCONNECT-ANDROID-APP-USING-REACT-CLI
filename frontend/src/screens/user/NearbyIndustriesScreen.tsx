import React, {useEffect, useState} from 'react';
import {Alert} from 'react-native';
import {ActivityIndicator, Text} from 'react-native-paper';
import {industryApi} from '@/api/services';
import {IndustryCard} from '@/components/IndustryCard';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';

export const NearbyIndustriesScreen = ({navigation, route}: any) => {
  const [industries, setIndustries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const {category, latitude, longitude, classificationSource} = route.params;

  useEffect(() => {
    const load = async () => {
      try {
        const response = await industryApi.nearby({category, latitude, longitude});
        setIndustries(response.data.industries);
      } catch (error: any) {
        Alert.alert('Unable to load industries', error.response?.data?.message || 'Please try again.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [category, latitude, longitude]);

  return (
    <ScreenShell
      title="Nearby industries"
      subtitle="These collectors are close to your location and interested in the selected waste category."
      animation={PAGE_ANIMATIONS.industries}>
      {loading ? <ActivityIndicator animating size="large" /> : null}
      {!loading && industries.length === 0 ? (
        <Text variant="bodyLarge">No matching industries found nearby for {category} yet.</Text>
      ) : null}
      {industries.map(industry => (
        <IndustryCard
          key={industry._id}
          industry={industry}
          onPress={() =>
            navigation.navigate('IndustryDetail', {
              industry,
              category,
              classificationSource,
              latitude,
              longitude,
            })
          }
        />
      ))}
    </ScreenShell>
  );
};

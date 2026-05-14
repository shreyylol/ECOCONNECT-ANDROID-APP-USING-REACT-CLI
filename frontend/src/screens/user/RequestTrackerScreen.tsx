import React, {useEffect, useState} from 'react';
import {Alert, StyleSheet} from 'react-native';
import {ActivityIndicator, Button, Surface, Text} from 'react-native-paper';
import {requestApi} from '@/api/services';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';

export const RequestTrackerScreen = ({navigation, route}: any) => {
  const requestId = route.params?.requestId;
  const [request, setRequest] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchRequest = async () => {
    try {
      const response = await requestApi.mine();
      const current = response.data.requests.find((entry: any) => entry._id === requestId) || response.data.requests[0];
      setRequest(current);
    } catch (error: any) {
      Alert.alert('Status unavailable', error.response?.data?.message || 'Unable to fetch request status.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, [requestId]);

  return (
    <ScreenShell
      title="Pickup request status"
      subtitle="The industry can accept, reject, and mark the collection as finished. Every change is reflected here."
      animation={PAGE_ANIMATIONS.request}>
      {loading ? <ActivityIndicator animating size="large" /> : null}
      {request ? (
        <Surface style={styles.panel}>
          <Text variant="titleMedium">{request.industry?.companyName}</Text>
          <Text variant="bodyMedium">Waste type: {request.wasteType}</Text>
          <Text variant="bodyMedium">Quantity: {request.quantityKg} kg</Text>
          <Text variant="bodyMedium">Status: {request.status.toUpperCase()}</Text>
          <Text variant="bodyMedium">Impact saved: {request.estimatedPollutionSavedKg.toFixed(1)} kg</Text>
        </Surface>
      ) : null}
      <Button mode="contained-tonal" onPress={fetchRequest}>
        Refresh status
      </Button>
      <Button mode="contained" onPress={() => navigation.navigate('Dashboard')}>
        Go to dashboard
      </Button>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  panel: {
    padding: 16,
    borderRadius: 18,
    gap: 8,
  },
});

import React, {useState} from 'react';
import {Alert} from 'react-native';
import {Button, Surface, Text} from 'react-native-paper';
import {requestApi} from '@/api/services';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';

export const IndustryRequestDetailScreen = ({route, navigation}: any) => {
  const [request, setRequest] = useState(route.params.request);
  const [loading, setLoading] = useState(false);

  const updateStatus = async (status: 'accepted' | 'rejected') => {
    try {
      setLoading(true);
      const response = await requestApi.updateStatus(request._id, status);
      setRequest(response.data.request);
      Alert.alert('Updated', `Pickup request ${status}.`);
    } catch (error: any) {
      Alert.alert('Action failed', error.response?.data?.message || 'Unable to update this request.');
    } finally {
      setLoading(false);
    }
  };

  const completePickup = async () => {
    try {
      setLoading(true);
      const response = await requestApi.complete(request._id);
      setRequest(response.data.request);
      Alert.alert('Collection completed', 'The user dashboard will now reflect the finished pickup.');
    } catch (error: any) {
      Alert.alert('Completion failed', error.response?.data?.message || 'Unable to complete the request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenShell
      title="Request details"
      subtitle="Use the industry workflow to accept, reject, or mark a collection as finished."
      animation={PAGE_ANIMATIONS.industry}>
      <Surface style={{padding: 16, borderRadius: 18, gap: 8}}>
        <Text variant="titleMedium">{request.user?.fullName}</Text>
        <Text variant="bodyMedium">Waste type: {request.wasteType}</Text>
        <Text variant="bodyMedium">Quantity: {request.quantityKg} kg</Text>
        <Text variant="bodyMedium">Notes: {request.notes || 'No notes added'}</Text>
        <Text variant="bodyMedium">Status: {request.status}</Text>
        <Text variant="bodyMedium">WhatsApp target: {request.industry?.whatsappNumber}</Text>
      </Surface>
      <Button mode="contained" loading={loading} disabled={request.status !== 'pending'} onPress={() => updateStatus('accepted')}>
        Accept request
      </Button>
      <Button mode="outlined" loading={loading} disabled={request.status !== 'pending'} onPress={() => updateStatus('rejected')}>
        Reject request
      </Button>
      <Button mode="contained-tonal" loading={loading} disabled={request.status !== 'accepted'} onPress={completePickup}>
        Finished collecting
      </Button>
      <Button onPress={() => navigation.goBack()}>Back to inbox</Button>
    </ScreenShell>
  );
};

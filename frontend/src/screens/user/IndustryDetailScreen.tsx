import React, {useState} from 'react';
import {Alert, Linking} from 'react-native';
import {Button, Chip, Surface, Text, TextInput} from 'react-native-paper';
import {requestApi} from '@/api/services';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';

export const IndustryDetailScreen = ({navigation, route}: any) => {
  const {industry, category, latitude, longitude, classificationSource} = route.params;
  const [quantityKg, setQuantityKg] = useState('5');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const sendPickupRequest = async () => {
    try {
      setLoading(true);
      const response = await requestApi.create({
        industryId: industry._id,
        wasteType: category,
        quantityKg: Number(quantityKg || 0),
        notes,
        location: {
          latitude,
          longitude,
        },
        classificationSource,
      });

      const whatsappUrl = response.data.whatsappUrl;
      if (whatsappUrl) {
        await Linking.openURL(whatsappUrl);
      }

      navigation.navigate('RequestTracker', {requestId: response.data.request._id});
    } catch (error: any) {
      Alert.alert('Request failed', error.response?.data?.message || 'Unable to send the pickup request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenShell
      title={industry.companyName}
      subtitle="Review the collector details and send a pickup request."
      animation={PAGE_ANIMATIONS.request}>
      <Surface style={{padding: 16, borderRadius: 18, gap: 10}}>
        <Text variant="titleMedium">{industry.companyName}</Text>
        <Text variant="bodyMedium">{industry.description}</Text>
        <Chip compact>{industry.distanceKm.toFixed(1)} km from you</Chip>
        <Chip compact style={{alignSelf: 'flex-start'}}>
          {category}
        </Chip>
        <Text variant="bodyMedium">WhatsApp: {industry.whatsappNumber}</Text>
      </Surface>
      <TextInput label="Estimated waste quantity (kg)" mode="outlined" keyboardType="decimal-pad" value={quantityKg} onChangeText={setQuantityKg} />
      <TextInput label="Pickup notes" mode="outlined" multiline numberOfLines={4} value={notes} onChangeText={setNotes} />
      <Button mode="contained" loading={loading} onPress={sendPickupRequest}>
        Send request for pickup
      </Button>
    </ScreenShell>
  );
};

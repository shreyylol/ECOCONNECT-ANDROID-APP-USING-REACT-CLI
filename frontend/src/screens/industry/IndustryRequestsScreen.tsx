import React, {useEffect, useState} from 'react';
import {Alert} from 'react-native';
import {ActivityIndicator, Button, Card, Chip, Text} from 'react-native-paper';
import {requestApi} from '@/api/services';
import {AvatarHeader} from '@/components/AvatarHeader';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';
import {useAuth} from '@/context/AuthContext';

export const IndustryRequestsScreen = ({navigation}: any) => {
  const {user, logout} = useAuth();
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const response = await requestApi.forIndustry();
      setRequests(response.data.requests);
    } catch (error: any) {
      Alert.alert('Request error', error.response?.data?.message || 'Unable to load industry requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const timer = setInterval(load, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <ScreenShell
      title="Industry pickup inbox"
      subtitle="Accept or reject requests from nearby users, then mark collection as finished when the waste has been received."
      animation={PAGE_ANIMATIONS.industry}>
      <AvatarHeader
        name={user?.companyName || user?.fullName || 'Industry'}
        subtitle="Collector interface"
        icon="industry"
        avatarLabel={user?.avatarLabel}
        avatarTone={user?.avatarTone}
      />
      <Button mode="contained-tonal" onPress={load}>
        Refresh requests
      </Button>
      {loading ? <ActivityIndicator animating size="large" /> : null}
      {requests.map(item => (
        <Card key={item._id} style={{marginBottom: 12}}>
          <Card.Content style={{gap: 8}}>
            <Text variant="titleMedium">{item.user?.fullName}</Text>
            <Text variant="bodyMedium">
              {item.wasteType} - {item.quantityKg} kg
            </Text>
            <Chip compact>{item.status}</Chip>
            <Button mode="contained" onPress={() => navigation.navigate('IndustryRequestDetail', {request: item})}>
              Open request
            </Button>
          </Card.Content>
        </Card>
      ))}
      <Button textColor="#B1493A" onPress={logout}>
        Logout
      </Button>
    </ScreenShell>
  );
};

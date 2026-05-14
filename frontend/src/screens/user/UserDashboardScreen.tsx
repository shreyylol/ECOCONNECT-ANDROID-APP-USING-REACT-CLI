import React, {useEffect, useState} from 'react';
import {Alert, StyleSheet, View} from 'react-native';
import {Button, Card, Text} from 'react-native-paper';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {dashboardApi} from '@/api/services';
import {AvatarHeader} from '@/components/AvatarHeader';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';
import {useAuth} from '@/context/AuthContext';

export const UserDashboardScreen = () => {
  const {user, logout} = useAuth();
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await dashboardApi.user();
        setSummary(response.data);
      } catch (error: any) {
        Alert.alert('Dashboard error', error.response?.data?.message || 'Unable to load your dashboard.');
      }
    };

    load();
  }, []);

  return (
    <ScreenShell
      title="Your impact dashboard"
      subtitle="Track completed pickups, acceptance progress, and total pollution reduction."
      animation={PAGE_ANIMATIONS.dashboard}>
      <AvatarHeader name={user?.fullName || 'Eco User'} subtitle="Personal impact snapshot" icon="user-circle" />
      <View style={styles.grid}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium">Completed pickups</Text>
            <Text variant="headlineSmall">{summary?.completedRequests ?? 0}</Text>
          </Card.Content>
        </Card>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium">Pollution controlled</Text>
            <Text variant="headlineSmall">{(summary?.pollutionControlledKg ?? 0).toFixed(1)} kg</Text>
          </Card.Content>
        </Card>
      </View>
      <Card style={styles.fullCard}>
        <Card.Content style={{gap: 8}}>
          <View style={styles.row}>
            <FontAwesome5 name="clipboard-check" size={16} color="#0E8F68" solid />
            <Text variant="bodyLarge">Accepted requests: {summary?.acceptedRequests ?? 0}</Text>
          </View>
          <View style={styles.row}>
            <FontAwesome5 name="clock" size={16} color="#0E8F68" solid />
            <Text variant="bodyLarge">Pending requests: {summary?.pendingRequests ?? 0}</Text>
          </View>
        </Card.Content>
      </Card>
      <Button textColor="#B1493A" onPress={logout}>
        Logout
      </Button>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    flex: 1,
  },
  fullCard: {
    borderRadius: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});

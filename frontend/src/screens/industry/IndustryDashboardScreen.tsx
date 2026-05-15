import React, {useEffect, useState} from 'react';
import {Alert, StyleSheet, View} from 'react-native';
import {Card, Text} from 'react-native-paper';
import {dashboardApi} from '@/api/services';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';

export const IndustryDashboardScreen = () => {
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await dashboardApi.industry();
        setSummary(response.data);
      } catch (error: any) {
        Alert.alert('Impact error', error.response?.data?.message || 'Unable to load industry impact.');
      }
    };

    load();
  }, []);

  return (
    <ScreenShell
      title="Industry impact"
      subtitle="Measure how much waste your organization has collected and the pollution reduction unlocked through EcoConnect."
      animation={PAGE_ANIMATIONS.dashboard}>
      <View style={styles.grid}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium">Completed collections</Text>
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
      <Card>
        <Card.Content style={{gap: 8}}>
          <Text variant="bodyLarge">Accepted: {summary?.acceptedRequests ?? 0}</Text>
          <Text variant="bodyLarge">Pending: {summary?.pendingRequests ?? 0}</Text>
          <Text variant="bodyLarge">Rejected: {summary?.rejectedRequests ?? 0}</Text>
          <Text variant="bodyLarge">Waste collected: {(summary?.totalWasteCollectedKg ?? 0).toFixed(1)} kg</Text>
        </Card.Content>
      </Card>
      <Card>
        <Card.Content style={{gap: 8}}>
          <Text variant="titleMedium">Top collected categories</Text>
          {(summary?.topCategories || []).map((item: any) => (
            <Text key={item.wasteType} variant="bodyLarge">
              {item.wasteType}: {Number(item.quantityKg).toFixed(1)} kg
            </Text>
          ))}
        </Card.Content>
      </Card>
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
});

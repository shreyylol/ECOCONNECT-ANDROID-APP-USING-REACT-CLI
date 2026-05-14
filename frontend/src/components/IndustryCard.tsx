import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, Card, Chip, Text} from 'react-native-paper';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

type Props = {
  industry: any;
  onPress: () => void;
};

export const IndustryCard = ({industry, onPress}: Props) => {
  return (
    <Card style={styles.card} mode="elevated">
      <Card.Content style={styles.content}>
        <View style={styles.header}>
          <View style={styles.badge}>
            <FontAwesome5 name="industry" size={18} color="#0E8F68" solid />
          </View>
          <View style={styles.grow}>
            <Text variant="titleMedium">{industry.companyName}</Text>
            <Text variant="bodySmall" style={styles.muted}>
              {industry.distanceKm.toFixed(1)} km away
            </Text>
          </View>
          <Chip compact>{industry.rating.toFixed(1)} star</Chip>
        </View>
        <Text variant="bodyMedium" style={styles.description}>
          {industry.description}
        </Text>
        <View style={styles.tags}>
          {industry.supportedWasteTypes.slice(0, 3).map((item: string) => (
            <Chip key={item} compact style={styles.tag}>
              {item}
            </Chip>
          ))}
        </View>
        <Button mode="contained" onPress={onPress}>
          View pickup option
        </Button>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  content: {
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EDF8F2',
  },
  grow: {
    flex: 1,
  },
  muted: {
    color: '#667D76',
  },
  description: {
    color: '#314542',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#F5F8F6',
  },
});

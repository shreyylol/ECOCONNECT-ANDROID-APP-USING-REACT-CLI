import React from 'react';
import {StyleSheet} from 'react-native';
import {Button, Surface, Text} from 'react-native-paper';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {ScreenShell} from '@/components/ScreenShell';
import {AvatarHeader} from '@/components/AvatarHeader';
import {PAGE_ANIMATIONS} from '@/constants/animations';
import {useAuth} from '@/context/AuthContext';

export const SegregationChoiceScreen = ({navigation}: any) => {
  const {user, logout} = useAuth();

  return (
    <ScreenShell
      title="Start a pickup"
      subtitle="First identify the waste category with AI, or skip directly to manual selection."
      animation={PAGE_ANIMATIONS.ai}>
      <AvatarHeader name={user?.fullName || 'Eco User'} subtitle="Your pickup profile is ready." />
      <Surface style={styles.panel}>
        <FontAwesome5 name="robot" size={24} color="#0E8F68" solid />
        <Text variant="titleMedium">AI waste segregation</Text>
        <Text variant="bodyMedium" style={styles.copy}>
          Use the EcoSavvy-inspired classification endpoint to detect the waste category from an image and show the category directly.
        </Text>
        <Button mode="contained" onPress={() => navigation.navigate('AiSegregation')}>
          Use AI segregation
        </Button>
      </Surface>
      <Button mode="outlined" onPress={() => navigation.navigate('ManualWasteType')}>
        Skip and choose manually
      </Button>
      <Button textColor="#B1493A" onPress={logout}>
        Logout
      </Button>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  panel: {
    borderRadius: 20,
    padding: 16,
    gap: 10,
    backgroundColor: '#F8FCFA',
  },
  copy: {
    color: '#4F6762',
  },
});

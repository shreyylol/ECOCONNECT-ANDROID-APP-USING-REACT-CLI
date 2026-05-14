import React from 'react';
import {StyleSheet} from 'react-native';
import {Button, Text} from 'react-native-paper';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';

export const WelcomeScreen = ({navigation}: any) => {
  return (
    <ScreenShell
      title="EcoConnect"
      subtitle="A waste pickup network inspired by ride-booking journeys, built for households and recycling industries."
      animation={PAGE_ANIMATIONS.welcome}>
      <Text variant="titleMedium" style={styles.body}>
        Log in or sign up to classify waste, find nearby collectors, and track the environmental impact of every pickup.
      </Text>
      <Button mode="contained" onPress={() => navigation.navigate('Login')}>
        Login
      </Button>
      <Button mode="outlined" onPress={() => navigation.navigate('Signup')}>
        Sign up
      </Button>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  body: {
    color: '#314542',
    lineHeight: 24,
  },
});

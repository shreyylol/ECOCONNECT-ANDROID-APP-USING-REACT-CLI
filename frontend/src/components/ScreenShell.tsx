import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import {Text} from 'react-native-paper';

type Props = {
  title: string;
  subtitle: string;
  animation: any;
  children: React.ReactNode;
};

export const ScreenShell = ({title, subtitle, animation, children}: Props) => {
  return (
    <LinearGradient colors={['#F5F0E6', '#FFFFFF']} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <LottieView source={animation} autoPlay loop style={styles.animation} />
          <Text variant="headlineMedium" style={styles.title}>
            {title}
          </Text>
          <Text variant="bodyMedium" style={styles.subtitle}>
            {subtitle}
          </Text>
        </View>
        <View style={styles.card}>{children}</View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 20,
    gap: 20,
  },
  hero: {
    paddingTop: 8,
    alignItems: 'center',
    gap: 8,
  },
  animation: {
    width: 190,
    height: 190,
  },
  title: {
    textAlign: 'center',
    color: '#1F2A2D',
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 8,
    textAlign: 'center',
    color: '#48625C',
    maxWidth: 320,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    gap: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 3,
  },
});

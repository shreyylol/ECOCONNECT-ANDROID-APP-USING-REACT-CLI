import React, {useState} from 'react';
import {Alert} from 'react-native';
import {Button, TextInput, Text} from 'react-native-paper';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';
import {useAuth} from '@/context/AuthContext';

export const LoginScreen = ({navigation}: any) => {
  const {login} = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    try {
      setLoading(true);
      await login({email, password});
    } catch (error: any) {
      Alert.alert('Login failed', error.response?.data?.message || 'Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenShell
      title="Welcome back"
      subtitle="Use your EcoConnect account to continue your waste pickup workflow."
      animation={PAGE_ANIMATIONS.login}>
      <TextInput label="Email address" mode="outlined" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput label="Password" mode="outlined" value={password} onChangeText={setPassword} secureTextEntry />
      <Button mode="contained" loading={loading} onPress={onSubmit}>
        Login
      </Button>
      <Text variant="bodyMedium">
        New here? <Text onPress={() => navigation.navigate('Signup')}>Create an account</Text>
      </Text>
    </ScreenShell>
  );
};

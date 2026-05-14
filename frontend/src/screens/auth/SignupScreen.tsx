import React, {useState} from 'react';
import {Alert, ScrollView, View} from 'react-native';
import {Button, SegmentedButtons, TextInput} from 'react-native-paper';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';
import {useAuth} from '@/context/AuthContext';
import {WASTE_CATEGORIES} from '@/constants/wasteCategories';

export const SignupScreen = () => {
  const {signup} = useAuth();
  const [role, setRole] = useState<'user' | 'industry'>('user');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    companyName: '',
    whatsappNumber: '',
    address: '',
    latitude: '',
    longitude: '',
    supportedWasteTypes: [WASTE_CATEGORIES[0]],
  });
  const [loading, setLoading] = useState(false);

  const update = (key: string, value: string) => setForm(current => ({...current, [key]: value}));

  const onSubmit = async () => {
    try {
      setLoading(true);
      await signup({
        ...form,
        role,
        latitude: Number(form.latitude || 0),
        longitude: Number(form.longitude || 0),
      });
    } catch (error: any) {
      Alert.alert('Signup failed', error.response?.data?.message || 'Unable to create the account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenShell
      title="Create your account"
      subtitle="Choose whether you are sending waste for collection or receiving pickups as an industry."
      animation={PAGE_ANIMATIONS.signup}>
      <SegmentedButtons
        value={role}
        onValueChange={value => setRole(value as 'user' | 'industry')}
        buttons={[
          {value: 'user', label: 'User'},
          {value: 'industry', label: 'Industry'},
        ]}
      />
      <ScrollView nestedScrollEnabled showsVerticalScrollIndicator={false}>
        <View style={{gap: 12}}>
          <TextInput label="Full name" mode="outlined" value={form.fullName} onChangeText={value => update('fullName', value)} />
          <TextInput label="Email" mode="outlined" value={form.email} onChangeText={value => update('email', value)} keyboardType="email-address" />
          <TextInput label="Password" mode="outlined" value={form.password} onChangeText={value => update('password', value)} secureTextEntry />
          <TextInput label="Phone number" mode="outlined" value={form.phone} onChangeText={value => update('phone', value)} />
          {role === 'industry' ? (
            <>
              <TextInput label="Company name" mode="outlined" value={form.companyName} onChangeText={value => update('companyName', value)} />
              <TextInput
                label="WhatsApp number"
                mode="outlined"
                value={form.whatsappNumber}
                onChangeText={value => update('whatsappNumber', value)}
              />
              <TextInput label="Address" mode="outlined" value={form.address} onChangeText={value => update('address', value)} />
              <TextInput label="Latitude" mode="outlined" value={form.latitude} onChangeText={value => update('latitude', value)} keyboardType="decimal-pad" />
              <TextInput label="Longitude" mode="outlined" value={form.longitude} onChangeText={value => update('longitude', value)} keyboardType="decimal-pad" />
              <TextInput
                label="Supported waste types (comma separated)"
                mode="outlined"
                value={form.supportedWasteTypes.join(', ')}
                onChangeText={value =>
                  setForm(current => ({
                    ...current,
                    supportedWasteTypes: value
                      .split(',')
                      .map(item => item.trim())
                      .filter(Boolean),
                  }))
                }
              />
            </>
          ) : null}
        </View>
      </ScrollView>
      <Button mode="contained" loading={loading} onPress={onSubmit}>
        Sign up
      </Button>
    </ScreenShell>
  );
};

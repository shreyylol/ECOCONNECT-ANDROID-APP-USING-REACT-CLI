import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Avatar, Text} from 'react-native-paper';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

type Props = {
  name: string;
  subtitle: string;
  icon?: string;
  avatarLabel?: string;
  avatarTone?: string;
};

export const AvatarHeader = ({name, subtitle, icon = 'leaf', avatarLabel, avatarTone = '#D8F3E7'}: Props) => {
  const label =
    avatarLabel ||
    name
      .split(' ')
      .map(chunk => chunk[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

  return (
    <View style={styles.row}>
      <Avatar.Text size={54} label={label} style={[styles.avatar, {backgroundColor: avatarTone}]} />
      <View style={styles.copy}>
        <Text variant="titleLarge">{name}</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          {subtitle}
        </Text>
      </View>
      <View style={styles.iconWrap}>
        <FontAwesome5 name={icon} size={18} color="#0E8F68" solid />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    backgroundColor: '#D8F3E7',
  },
  copy: {
    flex: 1,
  },
  subtitle: {
    color: '#5A726C',
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F0F9F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

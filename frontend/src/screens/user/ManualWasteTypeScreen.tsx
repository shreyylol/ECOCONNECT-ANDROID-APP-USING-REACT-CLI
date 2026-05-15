import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, Chip, Text} from 'react-native-paper';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';
import {WASTE_CATEGORIES} from '@/constants/wasteCategories';

export const ManualWasteTypeScreen = ({navigation}: any) => {
  const [selected, setSelected] = useState<string>('Plastic');

  return (
    <ScreenShell
      title="Choose waste manually"
      subtitle="Pick one of the 11 categories when you want to skip AI segregation."
      animation={PAGE_ANIMATIONS.manual}>
      <Text variant="titleMedium">Waste categories</Text>
      <View style={styles.wrap}>
        {WASTE_CATEGORIES.map(item => (
          <Chip key={item} selected={selected === item} onPress={() => setSelected(item)} style={styles.chip}>
            {item}
          </Chip>
        ))}
      </View>
      <Button
        mode="contained"
        onPress={() =>
          navigation.navigate('LocationPermission', {
            category: selected,
            classificationSource: 'manual',
          })
        }>
        Continue with {selected}
      </Button>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    marginBottom: 8,
  },
});

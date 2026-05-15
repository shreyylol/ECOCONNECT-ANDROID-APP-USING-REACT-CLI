import React, {useState} from 'react';
import {Alert, Image, StyleSheet, View} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {Button, Surface, Text} from 'react-native-paper';
import {mlApi} from '@/api/services';
import {ScreenShell} from '@/components/ScreenShell';
import {PAGE_ANIMATIONS} from '@/constants/animations';

export const AiSegregationScreen = ({navigation}: any) => {
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [predictedCategory, setPredictedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const response = await launchImageLibrary({mediaType: 'photo', selectionLimit: 1});
    const asset = response.assets?.[0];
    if (asset) {
      setSelectedImage(asset);
      setPredictedCategory(null);
    }
  };

  const classifyImage = async () => {
    if (!selectedImage?.uri) {
      Alert.alert('Select an image', 'Please choose a waste image before running AI segregation.');
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('image', {
        uri: selectedImage.uri,
        type: selectedImage.type || 'image/jpeg',
        name: selectedImage.fileName || 'waste-image.jpg',
      } as any);

      const response = await mlApi.classify(formData);
      setPredictedCategory(response.data.predictedCategory);
    } catch (error: any) {
      Alert.alert('Segregation error', error.response?.data?.message || 'Unable to classify the image right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenShell
      title="AI waste segregation"
      subtitle="Upload an image. The app shows the predicted category directly instead of a meter."
      animation={PAGE_ANIMATIONS.ai}>
      <Button mode="contained-tonal" onPress={pickImage}>
        Select waste image
      </Button>
      {selectedImage?.uri ? <Image source={{uri: selectedImage.uri}} style={styles.image} /> : null}
      <Button mode="contained" loading={loading} onPress={classifyImage}>
        Analyze image
      </Button>
      {predictedCategory ? (
        <Surface style={styles.resultBox}>
          <Text variant="titleMedium">Detected waste type</Text>
          <Text variant="headlineSmall" style={styles.resultText}>
            {predictedCategory}
          </Text>
          <Button
            mode="contained"
            onPress={() =>
              navigation.navigate('LocationPermission', {
                category: predictedCategory,
                classificationSource: 'ai',
              })
            }>
            Continue with this category
          </Button>
        </Surface>
      ) : null}
      <View style={styles.row}>
        <Button mode="outlined" onPress={() => navigation.navigate('ManualWasteType')}>
          Skip segregation
        </Button>
      </View>
    </ScreenShell>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 220,
    borderRadius: 18,
    backgroundColor: '#E7EFEA',
  },
  resultBox: {
    padding: 16,
    borderRadius: 18,
    gap: 10,
    backgroundColor: '#F2FBF6',
  },
  resultText: {
    color: '#0E8F68',
    fontWeight: '800',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});

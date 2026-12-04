
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Slider from '@react-native-community/slider';
import * as ImagePicker from 'expo-image-picker';

import CameraPreview from '../components/CameraPreview';
import ImageOverlay from '../components/ImageOverlay';

export default function DrawingScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [opacity, setOpacity] = useState(0.5);
  const [cameraKey, setCameraKey] = useState(0);

  async function selectImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);

      // Reinicia a câmera após retornar da galeria
      setCameraKey(prev => prev + 1);
    }
  }

  return (
    <View style={styles.container}>
      <CameraPreview key={cameraKey} />

      {imageUri && (
        <ImageOverlay
          uri={imageUri}
          opacity={opacity}
        />
      )}

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.button}
          onPress={selectImage}
        >
          <Text style={styles.buttonText}>
            {imageUri ? 'Trocar imagem' : 'Escolher imagem'}
          </Text>
        </TouchableOpacity>

        {imageUri && (
          <View style={styles.sliderContainer}>
            <Text style={styles.label}>
              Transparência: {Math.round(opacity * 100)}%
            </Text>

            <Slider
              style={{ width: '100%' }}
              minimumValue={0.1}
              maximumValue={1}
              value={opacity}
              onValueChange={setOpacity}
              minimumTrackTintColor="#ffffff"
              maximumTrackTintColor="#888888"
              thumbTintColor="#ffffff"
            />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  controls: {
    position: 'absolute',
    bottom: 35,
    left: 20,
    right: 20,
    alignItems: 'center',
    gap: 15,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  sliderContainer: {
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.75)',
    borderRadius: 10,
    padding: 12,
  },
  label: {
    color: '#fff',
    textAlign: 'center',
  },
});

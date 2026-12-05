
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
  const [rotation, setRotation] = useState(0);
  const [torchEnabled, setTorchEnabled] = useState(false);

  async function selectImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setRotation(0);
    }
  }

  function rotateLeft() {
    setRotation(prev => prev - 90);
  }

  function rotateRight() {
    setRotation(prev => prev + 90);
  }

  return (
    <View style={styles.container}>
      <CameraPreview torchEnabled={torchEnabled} />

      {imageUri && (
        <ImageOverlay
          key={imageUri}
          uri={imageUri}
          opacity={opacity}
          rotation={rotation}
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

        <TouchableOpacity
          style={[
            styles.torchButton,
            torchEnabled && styles.torchButtonActive,
          ]}
          onPress={() => setTorchEnabled(prev => !prev)}
        >
          <Text style={styles.torchButtonText}>
            🔦 Lanterna: {torchEnabled ? 'Ligada' : 'Desligada'}
          </Text>
        </TouchableOpacity>

        {imageUri && (
          <>
            <View style={styles.rotationControls}>
              <TouchableOpacity
                style={styles.rotationButton}
                onPress={rotateLeft}
              >
                <Text style={styles.rotationButtonText}>
                  ↶ 90°
                </Text>
              </TouchableOpacity>

              <Text style={styles.rotationLabel}>
                {((rotation % 360) + 360) % 360}°
              </Text>

              <TouchableOpacity
                style={styles.rotationButton}
                onPress={rotateRight}
              >
                <Text style={styles.rotationButtonText}>
                  ↷ 90°
                </Text>
              </TouchableOpacity>
            </View>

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
          </>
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
  torchButton: {
    backgroundColor: '#333',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 10,
  },
  torchButtonActive: {
    backgroundColor: '#b7791f',
  },
  torchButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  rotationControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  rotationButton: {
    backgroundColor: '#333',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 10,
  },
  rotationButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  rotationLabel: {
    color: '#fff',
    fontSize: 16,
    minWidth: 45,
    textAlign: 'center',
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

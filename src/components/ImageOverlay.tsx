
import { Image, StyleSheet } from 'react-native';

interface ImageOverlayProps {
  uri: string;
  opacity: number;
  rotation: number;
}

export default function ImageOverlay({
  uri,
  opacity,
  rotation,
}: ImageOverlayProps) {
  return (
    <Image
      source={{ uri }}
      style={[
        styles.image,
        {
          opacity,
          transform: [{ rotate: `${rotation}deg` }],
        },
      ]}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
});

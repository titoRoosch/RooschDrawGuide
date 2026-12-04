
import { Image, StyleSheet } from 'react-native';

interface ImageOverlayProps {
  uri: string;
  opacity: number;
}

export default function ImageOverlay({
  uri,
  opacity,
}: ImageOverlayProps) {
  return (
    <Image
      source={{ uri }}
      style={[
        styles.image,
        {
          opacity: opacity,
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

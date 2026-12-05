
import { Image } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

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
  // Posição da imagem
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  // Zoom da imagem
  const scale = useSharedValue(1);
  const startScale = useSharedValue(1);

  // Arrastar com um dedo
  const panGesture = Gesture.Pan()
    .onStart(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateX.value = startX.value + event.translationX;
      translateY.value = startY.value + event.translationY;
    });

  // Zoom com dois dedos
  const pinchGesture = Gesture.Pinch()
    .onStart(() => {
      startScale.value = scale.value;
    })
    .onUpdate((event) => {
      const newScale = startScale.value * event.scale;

      // Limita o zoom entre 1x e 4x
      scale.value = Math.min(
        Math.max(newScale, 1),
        4
      );
    });

  // Permite usar arraste e zoom
  // simultaneamente
  const combinedGesture = Gesture.Simultaneous(
    panGesture,
    pinchGesture
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${rotation}deg` },
      { scale: scale.value },
    ],
  }));

  return (
    <GestureDetector gesture={combinedGesture}>
      <Animated.Image
        source={{ uri }}
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'transparent',
          },
          { opacity },
          animatedStyle,
        ]}
        resizeMode="contain"
      />
    </GestureDetector>
  );
}

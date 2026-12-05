import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DrawingScreen from './src/screens/DrawingScreen';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <DrawingScreen />
    </GestureHandlerRootView>
  );
}
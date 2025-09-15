import '@/global.css';

import { PortalHost } from '@rn-primitives/portal';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { useFonts } from 'expo-font';
import { View } from 'react-native';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const [fontLoaded] = useFonts({
    'Nunito-ExtraLight': require('.././assets/fonts/Nunito/static/Nunito-ExtraLight.ttf'),
    'Nunito-ExtraLightItalic': require('.././assets/fonts/Nunito/static/Nunito-ExtraLightItalic.ttf'),
    'Nunito-Light': require('.././assets/fonts/Nunito/static/Nunito-Light.ttf'),
    'Nunito-LightItalic': require('.././assets/fonts/Nunito/static/Nunito-LightItalic.ttf'),
    'Nunito-Regular': require('.././assets/fonts/Nunito/static/Nunito-Regular.ttf'),
    'Nunito-Italic': require('.././assets/fonts/Nunito/static/Nunito-Italic.ttf'),
    'Nunito-Medium': require('.././assets/fonts/Nunito/static/Nunito-Medium.ttf'),
    'Nunito-MediumItalic': require('.././assets/fonts/Nunito/static/Nunito-MediumItalic.ttf'),
    'Nunito-SemiBold': require('.././assets/fonts/Nunito/static/Nunito-SemiBold.ttf'),
    'Nunito-SemiBoldItalic': require('.././assets/fonts/Nunito/static/Nunito-SemiBoldItalic.ttf'),
    'Nunito-Bold': require('.././assets/fonts/Nunito/static/Nunito-Bold.ttf'),
    'Nunito-BoldItalic': require('.././assets/fonts/Nunito/static/Nunito-BoldItalic.ttf'),
    'Nunito-ExtraBold': require('.././assets/fonts/Nunito/static/Nunito-ExtraBold.ttf'),
    'Nunito-ExtraBoldItalic': require('.././assets/fonts/Nunito/static/Nunito-ExtraBoldItalic.ttf'),
    'Nunito-Black': require('.././assets/fonts/Nunito/static/Nunito-Black.ttf'),
    'Nunito-BlackItalic': require('.././assets/fonts/Nunito/static/Nunito-BlackItalic.ttf'),
  });

  if (!fontLoaded) {
    return null;
  }

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />
      <Slot />
      <PortalHost />
    </View>
  );
}

import { Container } from '@/components/container';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, SafeAreaView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Screen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="grow">
      {/* <SafeAreaView> */}
      <View style={{ top: insets.top }} className="absolute z-10 w-full flex-row gap-1.5 px-4">
        <View className="h-1 flex-1 rounded-full bg-white"></View>
        <View className="h-1 flex-1 rounded-full bg-muted-foreground/80"></View>
        <View className="h-1 flex-1 rounded-full bg-muted-foreground/80"></View>
      </View>
      <Image
        resizeMode="cover"
        className="h-full w-full"
        source={require('@/assets/images/dubai.jpg')}
      />
      {/* </SafeAreaView> */}
      <LinearGradient
        colors={['rgba(0,0,0,0.82)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.0)', 'rgba(0,0,0,0.72)']}
        locations={[0, 0.28, 0.68, 1]}
        pointerEvents="none"
        style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }}
      />
    </View>
  );
}

// import { Footer } from '@/components/footer';
// import { Slot, Stack } from 'expo-router';
// import { View } from 'react-native';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';

// export default function MainLayout() {
//   return (
//     <View className="grow bg-background">
//       <View className="flex-1">
//         <GestureHandlerRootView className="flex-1">
//           <Stack
//             screenOptions={{
//               headerShown: false,
//             }}>
//             <Stack.Screen name="index" options={{ animation: 'slide_from_left' }} />
//             <Stack.Screen name="selection/index" options={{ animation: 'slide_from_right' }} />
//           </Stack>
//         </GestureHandlerRootView>
//       </View>
//       <Footer />
//     </View>
//   );
// }

import { Stack } from 'expo-router';
import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';

export default function MainLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Label>Главная</Label>
        <Icon sf={{ default: 'house', selected: 'house.fill' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="selection/index">
        <Label>Подборка</Label>
        <Icon sf={{ default: 'airplane', selected: 'airplane.circle.fill' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="favorites">
        <Label>Избранное</Label>
        <Icon sf={{ default: 'heart', selected: 'heart.fill' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <Label>Профиль</Label>
        <Icon sf={{ default: 'person', selected: 'person.fill' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="search" role="search">
        <Label>Search</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

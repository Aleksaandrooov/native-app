import { ScrollView, View } from 'react-native';
import { Stack } from 'expo-router';

export default function SearchIndex() {
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Search',
          headerSearchBarOptions: {
            placeholder: 'Search',
          },
        }}
      />
      <ScrollView>
        <View className="h-40"></View>
      </ScrollView>
    </>
  );
}

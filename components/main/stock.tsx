import { CalendarDays, CalendarFold, Clock, Heart, PlaneIcon } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { View, Image, FlatList, ViewToken, Pressable } from 'react-native';
import { S7Icon } from '../icon/s7-icon';
import { Text } from '../ui/text';
import { Button } from '../ui/button';
import { screenWidth } from '@/lib/screen';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

interface Props {
  className?: string;
}

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
];

export const Stock: React.FC<Props> = ({ className }) => {
  return (
    <View className={className}>
      <FlatList
        style={{ marginInline: -16, width: screenWidth }}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 1,
        }}
        data={DATA}
        horizontal
        pagingEnabled
        className="overflow-visible"
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push('/(main)/ticket')}
            className="mx-4 gap-2 rounded-t-2xl bg-white p-4"
            style={{ width: screenWidth - 32 }}>
            <View className="absolute -top-2 left-4 rounded-md bg-green-500 px-1 py-0.5">
              <Text className="text-xs font-bold text-white">Суперскидка 72%</Text>
            </View>
            <View className="flex-row items-start justify-between">
              <View className="gap-0.5">
                <View className="flex-row items-center gap-1.5">
                  <Text className="text-xl font-semibold">1 738 ₽</Text>
                  <Text className="text-muted-foreground line-through">5 252 ₽</Text>
                </View>
                <View className="flex-row items-center gap-1 self-start rounded-sm bg-accent px-1.5 py-0.5">
                  <CalendarFold size={16} />
                  <Text className="text-sm">28 янв, ср</Text>
                </View>
              </View>
              <Button size="icon" className="rounded-sm bg-muted" style={{ padding: 6 }}>
                <Heart size={16} />
              </Button>
            </View>
            <View className="gap-0.5">
              <View className="flex-row items-center gap-1.5">
                <View className="flex-1">
                  <Text className="font-medium text-muted-foreground">Москва</Text>
                </View>
                <View className="grow border-b border-dashed border-border" />
                <View className="rotate-45 pr-0.5 pt-0.5">
                  <PlaneIcon size={18} fill="#737373" strokeWidth={0} />
                </View>
                <View className="grow border-b border-dashed border-border" />
                <View className="flex-1 items-end">
                  <Text className="font-medium text-muted-foreground">Сочи</Text>
                </View>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-2xl font-semibold">18:20</Text>
                </View>
                <View className="rounded-lg bg-accent px-2 py-0.5">
                  <Text className="text-sm">2ч 40м</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-right text-2xl font-semibold">21:00</Text>
                </View>
              </View>
            </View>
            <View className="absolute -bottom-3 -left-3 size-6 rounded-full bg-background" />
            <View className="absolute -bottom-3 -right-3 size-6 rounded-full bg-background" />
          </Pressable>
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

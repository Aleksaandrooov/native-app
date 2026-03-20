import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Building2,
  CableCar,
  CalendarFold,
  ChevronLeft,
  ChevronRight,
  Heart,
  PlaneIcon,
  Sun,
  Utensils,
  Waves,
  X,
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { FlatList, Image, Pressable, SafeAreaView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet, {
  BottomSheetFooter,
  BottomSheetView,
  SCREEN_HEIGHT,
} from '@gorhom/bottom-sheet';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import { Animated as AnimatedNative } from 'react-native';
import { screenHeight, screenWidth } from '@/lib/screen';
import { ListNavigation } from '@/components/main/list-navigation';

const date = [
  {
    id: 1,
    price: 1738,
    oldPrice: 5252,
    date: '28 янв, ср',
    departure: '18:20',
    arrival: '21:00',
    duration: '2ч 40м',
  },
  {
    id: 2,
    price: 2140,
    oldPrice: 5890,
    date: '30 янв, пт',
    departure: '09:10',
    arrival: '11:45',
    duration: '2ч 35м',
  },
  {
    id: 3,
    price: 2490,
    oldPrice: 5960,
    date: '2 фев, вс',
    departure: '14:25',
    arrival: '17:05',
    duration: '2ч 40м',
  },
];

const images = [
  require('@/assets/images/sochi.jpg'),
  require('@/assets/images/dubai.jpg'),
  require('@/assets/images/sochi.jpg'),
];

const tags = [
  {
    icon: Waves,
    label: 'Море',
    span: 'пляжи и набережная',
  },
  {
    icon: CableCar,
    label: 'Горы',
    span: 'канатки и виды',
  },
];

export default function Screen() {
  const scrollX = useRef(new AnimatedNative.Value(0)).current;
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [variation, setVariation] = useState(date[0]);
  const insets = useSafeAreaInsets();
  const containerHeight = screenHeight - insets.bottom - 48;
  const snapPoints = [242, 472, containerHeight - insets.top - 70];

  const animatedPosition = useSharedValue(0);
  const height = containerHeight - snapPoints[0];

  const heroAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(animatedPosition.value, [0, height], [0.2, 1], Extrapolation.CLAMP),
    };
  });

  return (
    <View className="grow bg-black">
      <FlatList
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        data={tags}
        style={{ top: insets.top }}
        contentContainerStyle={{ paddingLeft: 8, paddingRight: 16 }}
        className="absolute left-0 right-0 top-0 z-10 flex-row"
        renderItem={({ item }) => (
          <View className="ml-2 rounded-2xl border border-white/15 bg-black/30 px-3 py-2">
            <View className="flex-row items-center gap-2">
              <item.icon size={16} color="white" />
              <Text className="font-semibold text-white">{item.label}</Text>
            </View>
            <Text className="text-xs text-white/70">{item.span}</Text>
          </View>
        )}
      />
      <Animated.View style={[{ height: 600 }, heroAnimatedStyle]}>
        {images.map((source, index) => {
          const inputRange = [
            (index - 1) * screenWidth,
            index * screenWidth,
            (index + 1) * screenWidth,
          ];

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [index === 0 ? 1 : 0, 1, index === images.length - 1 ? 1 : 0],
            extrapolate: 'clamp',
          });

          return (
            <AnimatedNative.Image
              key={index}
              source={source}
              resizeMode="cover"
              className="absolute h-full"
              style={[
                {
                  width: screenWidth,
                  opacity,
                },
              ]}
            />
          );
        })}
        <FlatList
          className="grow"
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={['1', '2', '3']}
          onScroll={AnimatedNative.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
            useNativeDriver: false,
          })}
          renderItem={() => (
            <View
              onStartShouldSetResponder={() => true}
              onResponderGrant={() => {
                bottomSheetRef.current?.snapToIndex(0);
              }}
              style={{ width: screenWidth }}
            />
          )}
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.82)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.0)', 'rgba(0,0,0,0.72)']}
          locations={[0, 0.28, 0.68, 1]}
          pointerEvents="none"
          style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }}
        />
        <ListNavigation
          length={images.length}
          scrollX={scrollX}
          itemWidth={screenWidth}
          minSize={8}
          maxSize={24}
          className="bottom-[82px]"
          classNameItem="bg-white"
        />
      </Animated.View>
      <BottomSheet
        animateOnMount={false}
        ref={bottomSheetRef}
        animatedPosition={animatedPosition}
        handleComponent={() => (
          <View className="rounded-t-[30px] border-b border-border/60 bg-card pb-2.5 pt-2">
            <View className="mx-auto h-1.5 w-12 rounded-full bg-muted-foreground/80" />
            <View className="mt-2.5 flex-row items-center justify-between px-4">
              <Pressable className="size-9 items-center justify-center rounded-full bg-muted">
                <X size={18} color="#171717" />
              </Pressable>

              <View className="items-center">
                <Text className="text-lg font-semibold">Москва — Сочи</Text>
                <Text className="text-xs text-muted-foreground">Прямой рейс</Text>
              </View>

              <Pressable className="size-9 items-center justify-center rounded-full bg-muted">
                <Heart size={18} color="#171717" />
              </Pressable>
            </View>
          </View>
        )}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        backgroundStyle={{
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
        }}
        footerComponent={(props) => (
          <BottomSheetFooter {...props}>
            <View className="border-border/50 bg-card px-4 pb-4 pt-1">
              <Button className="h-11 flex-row items-center justify-center gap-1 rounded-2xl bg-primary">
                <Text className="text-base font-semibold text-white">
                  Выбрать за {variation.price.toLocaleString()} ₽
                </Text>
                <ChevronRight color="white" />
              </Button>
            </View>
          </BottomSheetFooter>
        )}>
        <View className="px-4 pt-4">
          <View className="gap-4">
            <View className="rounded-[24px] bg-card">
              <View className="flex-row items-start justify-between">
                <View className="gap-2">
                  <View className="flex-row items-end gap-2">
                    <Text className="text-4xl font-bold">{variation.price.toLocaleString()} ₽</Text>
                    <Text className="pb-1 text-lg text-muted-foreground/70 line-through">
                      {variation.oldPrice.toLocaleString()} ₽
                    </Text>
                  </View>

                  <View className="flex-row items-center gap-2">
                    <View className="rounded-full bg-green-500/15 px-2.5 py-1">
                      <Text className="text-xs font-semibold text-green-600">
                        Скидка{' '}
                        {Math.round(
                          ((variation.oldPrice - variation.price) / variation.oldPrice) * 100
                        )}
                        %
                      </Text>
                    </View>
                    <Text className="text-sm text-muted-foreground">
                      за 1 пассажира · в одну сторону
                    </Text>
                  </View>
                </View>
              </View>

              <View className="mt-4 flex-row flex-wrap gap-2">
                <View className="flex-row items-center gap-1.5 rounded-xl bg-muted px-3 py-2">
                  <CalendarFold size={16} color="#525252" />
                  <Text className="font-medium">{variation.date}</Text>
                </View>

                <View className="flex-row items-center gap-1.5 rounded-xl bg-muted px-3 py-2">
                  <PlaneIcon size={16} fill="#525252" strokeWidth={0} />
                  <Text className="font-medium">Прямой рейс</Text>
                </View>

                <View className="flex-row items-center gap-1.5 rounded-xl bg-muted px-3 py-2">
                  <Utensils size={16} color="#525252" />
                  <Text className="font-medium">Питание</Text>
                </View>
              </View>
            </View>

            <View className="rounded-[24px] bg-muted p-4">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="pl-1 text-xs uppercase tracking-wide text-muted-foreground">
                    MOW
                  </Text>
                  <Text className="mt-1 text-3xl font-semibold">{variation.departure}</Text>
                  <Text className="pl-1 text-sm text-muted-foreground">Москва</Text>
                </View>

                <View className="mx-3 flex-1 items-center self-end">
                  <View className="w-full flex-row items-center gap-2">
                    <View className="h-px flex-1 bg-border" />
                    <View className="rounded-full bg-card px-2.5 py-1">
                      <Text className="text-xs font-semibold text-muted-foreground">
                        {variation.duration}
                      </Text>
                    </View>
                    <View className="h-px flex-1 bg-border" />
                  </View>

                  <View className="mb-px mt-3 flex-row items-center gap-1">
                    <PlaneIcon size={14} fill="#737373" strokeWidth={0} />
                    <Text className="text-xs text-muted-foreground">без пересадок</Text>
                  </View>
                </View>

                <View className="items-end">
                  <Text className="pr-1 text-xs uppercase tracking-wide text-muted-foreground">
                    AER
                  </Text>
                  <Text className="mt-1 text-3xl font-semibold">{variation.arrival}</Text>
                  <Text className="pr-1 text-sm text-muted-foreground">Сочи</Text>
                </View>
              </View>
            </View>
            <View className="gap-2">
              <View className="flex-row items-center justify-between pl-1">
                <Text className="text-lg font-semibold">Ближайшие даты</Text>
                <Text className="text-sm text-muted-foreground">Сравните цены</Text>
              </View>

              <FlatList
                className="-mx-4"
                data={date}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingLeft: 8, paddingRight: 16 }}
                getItemLayout={(_, index) => ({
                  length: 132,
                  offset: 132 * index,
                  index,
                })}
                renderItem={({ item }) => {
                  const isActive = item.id === variation.id;

                  return (
                    <Pressable
                      onPress={() => setVariation(item)}
                      className={cn(
                        'ml-2 w-[120px] rounded-2xl px-3 py-3',
                        isActive ? 'border-primary bg-primary' : 'border-border bg-muted'
                      )}>
                      <Text className={cn('font-semibold', isActive ? 'text-white' : 'text-black')}>
                        {item.date}
                      </Text>

                      <Text
                        className={cn(
                          'text-sm font-medium',
                          isActive ? 'text-white' : 'text-muted-foreground'
                        )}>
                        {item.price.toLocaleString()} ₽
                      </Text>
                    </Pressable>
                  );
                }}
              />
            </View>
          </View>
        </View>
      </BottomSheet>
    </View>
  );
}

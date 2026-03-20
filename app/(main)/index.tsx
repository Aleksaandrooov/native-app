import { Container } from '@/components/container';
import { Pilot } from '@/components/main/pilot';
import { Plane } from '@/components/main/plane';
import { Rate } from '@/components/main/rate';
import { Stock } from '@/components/main/stock';
import { Tour } from '@/components/main/tour';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { router, Stack } from 'expo-router';
import { ChevronRight, Search, TicketsPlane, Snowflake } from 'lucide-react-native';

import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, Pressable, SafeAreaView, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TypeAnimation } from 'react-native-type-animation';

export default function Screen() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();
  const [hiddenType, setHeiddenType] = useState(false);

  const BLOCK_HEIGHT = 100;

  const endScroll = insets.top + 10 + BLOCK_HEIGHT;
  const startScroll = endScroll / 3;
  const startFade = endScroll / 2;
  const endFade = endScroll / 1.5;

  const marginX = scrollY.interpolate({
    inputRange: [startScroll, endScroll],
    outputRange: [16, 0],
    extrapolate: 'clamp',
  });

  const height = scrollY.interpolate({
    inputRange: [startScroll, endScroll],
    outputRange: [96, 48],
    extrapolate: 'clamp',
  });

  const opacityBorderExit = scrollY.interpolate({
    inputRange: [startFade, endFade],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const opacityBorderStart = scrollY.interpolate({
    inputRange: [endFade, endScroll],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const opacityInputExit = scrollY.interpolate({
    inputRange: [startScroll, endFade],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const opacityInputStart = scrollY.interpolate({
    inputRange: [endFade + 1, endScroll],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const opacityBackground = scrollY.interpolate({
    inputRange: [startScroll, endFade],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const opacityText = scrollY.interpolate({
    inputRange: [0, startFade],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const rounded = scrollY.interpolate({
    inputRange: [startScroll, endFade],
    outputRange: [16, 0],
    extrapolate: 'clamp',
  });

  const marginLeft = scrollY.interpolate({
    inputRange: [startScroll, endScroll - endScroll / 5],
    outputRange: [16, 8],
    extrapolate: 'clamp',
  });

  // const onScrollEndDrag = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
  //   const offsetY = e.nativeEvent.contentOffset.y;
  //   const velocityY = e.nativeEvent.velocity?.y || 0; // px/ms
  //   const snapPoint = endScroll;
  //   const decelerationRate = 0.998; // обычный ScrollView fast

  //   // расстояние до snap
  //   const distance = snapPoint - offsetY;

  //   // минимальная скорость для достижения snap
  //   const threshold = Math.abs(distance) * (1 - decelerationRate);

  //   if (Math.abs(velocityY) < threshold && offsetY < snapPoint) {
  //     // медленный свайп — делаем snap
  //     scrollViewRef.current?.scrollTo({
  //       y: offsetY > snapPoint / 2 ? snapPoint : 0,
  //       animated: true,
  //     });
  //   }
  // };

  useEffect(() => {
    const listenerId = scrollY.addListener(({ value }) => {
      if (value >= endScroll) {
        setHeiddenType(true);
      } else {
        setHeiddenType(false);
      }
    });

    return () => {
      scrollY.removeListener(listenerId);
    };
  }, [scrollY]);

  return (
    <View className="bg-background">
      {/* <Stack.Screen
        options={{
          title: 'Главная',
          headerSearchBarOptions: {
            placeholder: 'Search',
            placement: 'integratedButton',
          },
          
        }}
      /> */}
      <Animated.ScrollView
        stickyHeaderIndices={[0]}
        ref={scrollViewRef}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: false,
        })}
        snapToOffsets={[
          0,
          endScroll,
          ...Array(5000)
            .fill(0)
            .map((_, i) => endScroll + i + 1),
        ]}
        decelerationRate="normal"
        contentContainerStyle={{ paddingBottom: 25, paddingTop: insets.top + 10 + BLOCK_HEIGHT }}>
        <SafeAreaView>
          <Animated.View
            style={{ top: '-40%', opacity: opacityText }}
            className="absolute z-10 flex-col gap-1 px-5 pr-6">
            <Text className="text-lg font-medium text-muted-foreground">Привет, Никита!</Text>
            <Text className="text-3xl font-bold">Куда полетим в этот раз?</Text>
          </Animated.View>
          <Animated.View
            style={{
              paddingTop: insets.top + 10,
              marginInline: marginX,
            }}
            className="relative flex-col justify-end bg-background px-4 pb-4">
            <Animated.View
              style={{ opacity: opacityBackground, borderRadius: rounded }}
              className="absolute inset-0 top-11 bg-muted">
              <View className="absolute -top-9 left-1/2 -translate-x-1/2 rounded-lg bg-muted p-1">
                <View className="rounded-md bg-card p-2">
                  <TicketsPlane size={32} />
                </View>
              </View>
            </Animated.View>
            <Animated.View className="flex-row items-center rounded-2xl bg-input pl-3">
              <Search size={22} />
              <Animated.View
                style={{
                  marginLeft,
                  height,
                }}
                className="flex-1">
                <Animated.View style={{ opacity: opacityInputExit }} className="h-full">
                  <Input
                    placeholder="Откуда"
                    defaultValue="Санкт-Петербург"
                    className="h-1/2 rounded-none rounded-tr-2xl border-0 pl-0 pt-2 shadow-none"
                  />
                  <Animated.View
                    style={{ opacity: opacityBorderExit }}
                    className="absolute top-1/2 w-full -translate-y-1/2 border-b border-border/50"
                  />
                  <View className="relative h-1/2">
                    <Input
                      placeholder="Куда - "
                      className="flex-1 rounded-none rounded-br-2xl border-0 pl-0 shadow-none"
                    />
                    {!hiddenType && (
                      <View
                        className="absolute h-full flex-row items-center pb-px"
                        style={{ left: 52 }}>
                        <TypeAnimation
                          preRenderText="Сочи"
                          typeSpeed={80}
                          deletionSpeed={60}
                          delayBetweenSequence={1500}
                          sequence={[{ text: 'Сочи' }, { text: 'Анапа' }, { text: 'Турция' }]}
                          style={{
                            fontSize: 16,
                            color: 'rgba(115, 115, 115, 0.5)',
                            fontFamily: 'Nunito',
                          }}
                          loop
                        />
                      </View>
                    )}
                  </View>
                </Animated.View>
                <Animated.View
                  className="absolute top-0 h-full w-full"
                  style={{ opacity: opacityInputStart }}>
                  <Input
                    placeholder="Откуда - Куда"
                    className="flex-1 rounded-none border-0 bg-card/0 pl-0 font-medium"
                  />
                </Animated.View>
              </Animated.View>
            </Animated.View>
            <Animated.View
              style={{ opacity: opacityBorderStart }}
              className="absolute bottom-0 left-0 right-0 h-px bg-border"
            />
          </Animated.View>
        </SafeAreaView>
        <Container className="mt-5 flex-col gap-5">
          <Button
            onPress={() => router.push('/(onboarding)')}
            className="h-[72px] justify-normal rounded-2xl px-3 py-3">
            <View className="aspect-[4/4] h-full">
              <Image source={require('@/assets/images/happy.png')} className="size-full" />
            </View>
            <Text className="flex-1 pr-6 text-base font-medium leading-5">
              Ваши новогодние подарки уже здесь!
            </Text>
            <View className="ml-auto">
              <ChevronRight strokeWidth={1.5} />
            </View>
          </Button>
          <View className="rounded-2xl bg-card">
            <Text variant="h4" className="mb-1 ml-1 px-2.5 pt-2.5">
              Лучшие туры
            </Text>
            <Tour />
            <Button className="mx-2.5 mb-2.5 mt-2.5 bg-muted">
              <Text className="text-base font-semibold">Показать ещё</Text>
            </Button>
          </View>
          <View className="flex-col rounded-2xl bg-card">
            <View className="ml-1 flex-row items-center justify-between px-2.5 pt-2.5">
              <Text variant="h4">Наши самолеты</Text>
              <Button size="icon" className="shadow-none">
                <ChevronRight strokeWidth={1.5} />
              </Button>
            </View>
            <Plane />
          </View>
          {/* <View className="flex-col gap-0.5 rounded-2xl bg-card p-2.5">
            <Image source={require('@/assets/images/bonus.png')} className="size-14 self-center" />
            <View className="items-center px-6">
              <Text className="text-xl font-semibold">Копите баллы</Text>
              <Text className="text-center text-muted-foreground">
                Авторизируйтесь. Покупайте билеты и получайте баллы
              </Text>
            </View>
            <Button className="mx-1 mb-1 mt-2 bg-muted">
              <Text className="text-base font-semibold">Авторизоваться</Text>
            </Button>
          </View> */}
          <View>
            <Stock />
            <View className="overflow-hidden rounded-b-2xl bg-card">
              <View className="w-full border-t border-dashed border-border pb-px">
                <View className="absolute -bottom-3 -left-3 size-6 rounded-full bg-background" />
                <View className="absolute -bottom-3 -right-3 size-6 rounded-full bg-background" />
              </View>
              <Button className="mx-3.5 mb-3.5 mt-3.5 bg-muted">
                <Text className="text-base font-semibold">Показать ещё</Text>
              </Button>
            </View>
          </View>
          <Button className="h-[72px] justify-normal rounded-2xl px-3 py-3">
            <View className="aspect-[4/4] h-full p-1">
              <Image source={require('@/assets/images/bonus.png')} className="size-full" />
            </View>
            <Text className="flex-1 pr-2 text-base font-medium leading-5">
              Зарегистрируйтесь и получайте баллы
            </Text>
            <View className="ml-auto">
              <ChevronRight strokeWidth={1.5} />
            </View>
          </Button>
          <View className="w-full gap-1">
            <View className="aspect-[4/4]">
              <View className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 flex-row items-center gap-1 rounded-xl bg-card px-2 py-0.5">
                <TicketsPlane size={18} strokeWidth={1.75} />
                <Text className="text-sm font-semibold">Сочи от {(4589).toLocaleString()} ₽</Text>
              </View>
              <Image
                source={require('@/assets/images/sochi.jpg')}
                resizeMode="cover"
                className="h-full w-full rounded-xl"
              />
            </View>
          </View>
          <View className="flex-col rounded-2xl bg-card">
            <View className="ml-1 flex-row items-center justify-between px-2.5 pt-2.5">
              <Text variant="h4">Наши тарифы</Text>
              <Button size="icon" className="shadow-none">
                <ChevronRight strokeWidth={1.5} />
              </Button>
            </View>
            <Rate />
          </View>
          <View className="flex-col gap-0.5 rounded-2xl bg-card p-2.5">
            <View className="absolute left-5 top-5 rotate-6">
              <Snowflake color="#f1f1f1" size={28} />
            </View>
            <View className="absolute right-7 top-7 rotate-12">
              <Snowflake color="#f1f1f1" size={32} />
            </View>
            <View className="absolute bottom-16 left-14 z-10 rotate-12">
              <Snowflake color="#f1f1f1" size={36} />
            </View>
            <Image source={require('@/assets/images/happy2.png')} className="size-14 self-center" />
            <View className="items-center px-8">
              <Text className="text-xl font-semibold">С Новым годом!</Text>
              <Text className="text-center text-muted-foreground">
                Билеты нужны? У нас горячие есть, с пылу с жару
              </Text>
            </View>
            <Button className="mx-1 mb-1 mt-2 bg-muted">
              <Text className="text-base font-semibold">Перейти</Text>
            </Button>
          </View>
          <View className="flex-col rounded-2xl bg-card">
            <View className="ml-1 flex-row items-center justify-between px-2.5 pt-2.5">
              <Text variant="h4">Наши пилоты</Text>
              <Button size="icon" className="shadow-none">
                <ChevronRight strokeWidth={1.5} />
              </Button>
            </View>
            <Pilot />
          </View>
        </Container>
      </Animated.ScrollView>
    </View>
  );
}

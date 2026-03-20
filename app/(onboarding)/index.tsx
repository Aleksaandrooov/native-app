import { Container } from '@/components/container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { screenWidth } from '@/lib/screen';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  View,
} from 'react-native';

export default function Screen() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);
  const [name, setName] = useState('');

  const page = [
    {
      label: 'Привет',
      span: 'Очень рады тебя видеть, надеюсь тебе тут понравится',
      children: (
        <>
          <Image
            resizeMode="center"
            className="w-full flex-1"
            source={require('@/assets/images/logo.png')}
          />
          <View className="w-full flex-1 flex-row justify-center px-6">
            <Button
              onPress={() => flatListRef.current?.scrollToIndex({ index: 1 })}
              className="mt-auto h-12 w-full rounded-2xl bg-primary py-0">
              <Text className="text-base font-semibold text-white">Вперед</Text>
            </Button>
          </View>
        </>
      ),
    },
    {
      label: 'Как тебя зовут',
      span: 'Тогда мы сможем обращаться к тебе так, как тебе приятно',
      children: (
        <>
          <Input
            onChangeText={(value) => setName(value)}
            value={name}
            className="h-auto border-0 py-0 text-center text-5xl leading-snug shadow-none"
            placeholder="Твое имя"
          />
          <View className="w-full flex-1 flex-row justify-center px-6">
            <Button
              onPress={() => flatListRef.current?.scrollToIndex({ index: 2 })}
              disabled={!name}
              className="mt-auto h-12 w-full rounded-2xl bg-primary py-0">
              <Text className="text-base font-semibold text-white">Готово</Text>
            </Button>
          </View>
        </>
      ),
    },
    {
      label: 'Включишь уведомления',
      span: 'Тогда мы подскажем выгодные билеты и напомним о поездке',
      children: (
        <>
          <Image
            resizeMode="center"
            className="w-full flex-1"
            source={require('@/assets/images/bell.png')}
          />
          <View className="mx-6 flex-1 justify-end gap-2.5">
            <Button className="h-12 rounded-2xl bg-primary">
              <Text className="py-0 text-base font-semibold text-white">Разрешить уведомления</Text>
            </Button>
            <Button
              className="h-12 rounded-2xl bg-accent"
              onPress={() => flatListRef.current?.scrollToIndex({ index: 3 })}>
              <Text className="text-base font-semibold text-black">Пропустить</Text>
            </Button>
          </View>
        </>
      ),
    },
    {
      label: 'Управления данными',
      span: 'Мы используем куки и другие технологии - без них приложение не сможет работать',
      children: (
        <>
          <Image
            resizeMode="center"
            className="w-full flex-1"
            source={require('@/assets/images/cookie.png')}
          />
          <View className="flex-1 justify-end gap-2.5">
            <Button
              className="mx-6 h-12 rounded-2xl bg-primary"
              onPress={() => router.push('/(main)')}>
              <Text className="py-0 text-base font-semibold text-white">Хорошо</Text>
            </Button>
          </View>
        </>
      ),
    },
  ];

  const ITEM_WIDTH = screenWidth - 32;

  return (
    <View className="grow bg-white">
      <KeyboardAvoidingView
        keyboardVerticalOffset={20}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <SafeAreaView className="grow">
          <Container className="grow gap-5">
            <View className="flex-row gap-1.5">
              {page.map((_, i) => {
                const inputRange = [(i - 1) * screenWidth, i * screenWidth, (i + 1) * screenWidth];

                const progressWidth = scrollX.interpolate({
                  inputRange,
                  outputRange: ['-100%', '0%', '0%'],
                  extrapolate: 'clamp',
                });

                return (
                  <View key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-accent">
                    <Animated.View
                      style={{ transform: [{ translateX: progressWidth }] }}
                      className="h-full w-full rounded-full bg-black"
                    />
                  </View>
                );
              })}
            </View>
            <FlatList
              ref={flatListRef}
              onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
                useNativeDriver: false,
              })}
              data={page.filter((_, i) => (!name ? i < 2 : true))}
              horizontal
              className="-mx-4 flex-row"
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              renderItem={({ item }) => (
                <View style={{ width: ITEM_WIDTH }} className="mx-4">
                  <View className="flex-1">
                    <Text className="text-2xl font-semibold">{item.label}</Text>
                    <Text className="font-medium text-muted-foreground">{item.span}</Text>
                  </View>
                  {item.children}
                </View>
              )}
            />
          </Container>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}

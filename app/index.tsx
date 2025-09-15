import { Container } from '@/components/container';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { ChevronRight, Ellipsis, Martini, PawPrint } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

export default function Screen() {
  const [select, setSelect] = useState<null | number>(null);

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 20, paddingTop: 20 }}>
      <Container className="flex-col">
        <View className="flex-row items-center justify-between px-4">
          <Text className="text-2xl font-semibold text-white">AirLow</Text>
          <Select className="">
            <SelectTrigger classNameChevronDown="text-white" className="rounded-xl border-white">
              <SelectValue placeholder="Язык" className="text-white" />
            </SelectTrigger>
            <SelectContent className="mt-1 min-w-min">
              <SelectItem value="RU" label="RU" className="text-white" />
            </SelectContent>
          </Select>
        </View>
        <View className="mt-4 px-4">
          <Text className="text-4xl text-white">Привет, Никита!</Text>
          <Text className="text-white">Куда полетим?</Text>
        </View>
        <View className="mt-4 rounded-3xl bg-neutral-200">
          {[...Array(3)].map((_, i) => (
            <View key={i} className="flex-col gap-3 p-3">
              <View className="relative flex-col rounded-2xl bg-white">
                <View className="flex-row justify-between gap-2 px-3 pt-3">
                  <View className="flex-col">
                    <Text className="text-sm text-muted-foreground">Ближайший рейс</Text>
                    {/* Номер рейса */}
                    <Text className="text-lg font-semibold">Санкт-Петербург - Сочи</Text>
                  </View>
                  <Button variant="secondary" size="icon" className="rounded-full">
                    <Ellipsis size={18} />
                  </Button>
                </View>
                <View className="my-1 h-px bg-muted" />
                <View className="px-3">
                  <View className="flex-row justify-between">
                    <Text className="text-muted-foreground">AER</Text>
                    <Text className="text-muted-foreground">DME</Text>
                  </View>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-2xl font-bold">15:14</Text>
                    <Text className="mt-0.5 self-start text-sm text-muted-foreground">
                      ....................
                    </Text>
                    <Text className="text-sm text-muted-foreground">2ч 30м</Text>
                    <Text className="mt-0.5 self-start text-sm text-muted-foreground">
                      ....................
                    </Text>
                    <Text className="text-2xl font-bold">17:44</Text>
                  </View>
                  <View className="flex-row justify-between">
                    <Text className="text-sm">21 сен</Text>
                    <Text className="text-sm text-muted-foreground">по расписанию</Text>
                    <Text className="text-sm">21 сен</Text>
                  </View>
                  <Button
                    variant={select === i ? 'secondary' : 'default'}
                    className="mt-2"
                    onPress={() => setSelect(i)}>
                    {/* <Text className="font-semibold text-muted-foreground">Выбрать</Text> */}
                    <Text>{select === i ? 'Выбрано' : 'Выбрать'}</Text>
                  </Button>
                </View>
                <View className="my-2 h-px bg-muted" />
                <View className="flex-row justify-between px-4 pb-3">
                  <Text className="text-sm font-semibold">Детали</Text>
                  <View className="flex-row items-center gap-2">
                    <Martini size={18} color="hsl(0, 0%, 65.1%)" fill="hsl(0, 0%, 65.1%)" />
                    <PawPrint size={18} color="hsl(215, 100%, 58%)" fill="hsl(215, 100%, 58%)" />
                    <ChevronRight size={18} />
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </Container>
    </ScrollView>
  );
}

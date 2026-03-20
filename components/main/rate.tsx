import { screenWidth } from '@/lib/screen';
import { Armchair, Backpack, Briefcase, Circle, Infinity, Star } from 'lucide-react-native';
import React, { useRef } from 'react';
import { Animated, FlatList, Text, View } from 'react-native';
import { List } from './list';

interface Props {
  className?: string;
}

const rate = [
  {
    id: 1,
    name: 'Эконом',
    baggage: 10,
    countBaggage: 1,
    carryon: '36x30x27',
  },
  {
    id: 2,
    name: 'Комфорт',
    baggage: 25,
    countBaggage: 2,
    carryon: '55x40x23',
    place: 'стандарт',
  },
  {
    id: 3,
    name: 'Бизнес',
    baggage: 50,
    countBaggage: 3,
    carryon: '55x40x23',
    place: 'свободный',
    priority: true,
  },
];

export const Rate: React.FC<Props> = ({ className }) => {
  return (
    <List array={rate}>
      {({ item }) => (
        <View style={{ width: screenWidth - 52 }} className="mx-2.5 items-center justify-center">
          <View className="absolute left-0 top-0 ml-1 flex-row items-center gap-1">
            <Circle size={16} strokeWidth={1.5} />
            <Text className="text-sm">{item.name}</Text>
            <Text className="text-xs text-muted-foreground">({item.id}-ур)</Text>
          </View>
          <View className="items-center gap-1">
            <View className="flex-row items-center gap-1">
              <Briefcase size={18} strokeWidth={1.5} />
              <Text className="text-sm">Багаж до {item.baggage} кг</Text>
              <Text className="text-sm text-muted-foreground">({item.countBaggage} шт)</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Backpack size={18} strokeWidth={1.5} />
              <Text className="text-sm">Ручная кладь до {item.carryon} см</Text>
              <View className="flex-row items-center">
                <Text className="text-sm text-muted-foreground">(</Text>
                <Infinity size={18} strokeWidth={1.75} color="#737373" />
                <Text className="text-sm text-muted-foreground">)</Text>
              </View>
            </View>
            {item.place && (
              <View className="flex-row items-center gap-1">
                <Armchair size={18} strokeWidth={1.5} />
                <Text className="text-sm">Выбор места</Text>
                <Text className="text-sm text-muted-foreground">({item.place})</Text>
              </View>
            )}
            {item.priority && (
              <View className="flex-row items-center gap-1">
                <Star size={18} strokeWidth={1.5} />
                <Text className="text-sm">Приоритет</Text>
                <Text className="text-sm text-muted-foreground">(наивысший)</Text>
              </View>
            )}
          </View>
        </View>
      )}
    </List>
  );
};

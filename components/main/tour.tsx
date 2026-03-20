import React, { useEffect } from 'react';
import { FlatList, View, Image, Text } from 'react-native';
import axios from 'axios';
import { Plane, PlaneTakeoff } from 'lucide-react-native';
import { cn } from '@/lib/utils';
import { screenWidth } from '@/lib/screen';
import { Skeleton } from '../ui/skeleton';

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

interface TourItem {
  id: number;
  name: string;
  image: string;
  country: string;
}

export const Tour: React.FC<Props> = ({ className }) => {
  const [tours, setTours] = React.useState<TourItem[]>([]);

  useEffect(() => {
    async function fetchTours() {
      try {
        const response = await axios.get('http://localhost:3000/api/city/all');
        setTours(response.data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchTours();
  }, []);

  const images = {
    'sochi.jpg': require('@/assets/images/sochi.jpg'),
    'turkey.jpg': require('@/assets/images/turkey.jpg'),
    'dubai.jpg': require('@/assets/images/dubai.jpg'),
    'thailand.jpg': require('@/assets/images/thailand.jpg'),
  };

  const SIDE_PADDING = 26;
  const GAP = 10;
  const ITEMS_PER_SCREEN = 3;

  const itemWidth =
    (screenWidth - SIDE_PADDING * 2 - GAP * (ITEMS_PER_SCREEN - 1)) / ITEMS_PER_SCREEN;

  const snapInterval = itemWidth + GAP;

  return (
    <FlatList
      snapToInterval={snapInterval}
      decelerationRate="normal"
      horizontal
      data={tours.length ? tours : [...Array(3)]}
      renderItem={({ item, index }) => {
        return (
          <View
            style={{ width: itemWidth }}
            className={cn(
              'ml-2.5 flex-col gap-1 rounded-lg',
              index === tours.length - 1 ? 'mr-2.5' : ''
            )}>
            <View className="aspect-[11/13] w-full">
              {item?.image ? (
                <Image
                  source={images[item.image as keyof typeof images]}
                  resizeMode="cover"
                  className="h-full w-full rounded-md"
                />
              ) : (
                <Skeleton className="size-full" />
              )}
            </View>
            <View className="gap-0.5 px-1">
              <View className="flex-row justify-between gap-1.5">
                {item?.name ? (
                  <Text>{item.name}</Text>
                ) : (
                  <Skeleton className="h-[17px] w-1/2 rounded-sm" />
                )}
                {item?.country ? (
                  <Text className="text-muted-foreground">{item?.country}1</Text>
                ) : (
                  <Skeleton className="h-[17px] w-6 rounded-sm" />
                )}
              </View>
              {item?.id ? (
                <View className="flex-row items-center gap-1">
                  <PlaneTakeoff size={14} color="#737373" strokeWidth={1.75} />
                  <Text className="text-xs">от {(1000 * item?.id).toLocaleString()} ₽</Text>
                </View>
              ) : (
                <Skeleton className="h-4 w-2/3 rounded-sm" />
              )}
            </View>
          </View>
        );
      }}
      showsHorizontalScrollIndicator={false}
    />
  );
};

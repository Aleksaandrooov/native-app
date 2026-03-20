import { screenWidth } from '@/lib/screen';
import axios from 'axios';
import { PlaneIcon } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Image, Text, View } from 'react-native';
import { List } from './list';

interface Props {
  className?: string;
}

interface PlaceItem {
  id: number;
  name: string;
  image: string;
  places: number;
}

export const Plane: React.FC<Props> = ({ className }) => {
  const [plane, setPlane] = React.useState<PlaceItem[]>([]);

  useEffect(() => {
    async function fetchTours() {
      try {
        const response = await axios.get('http://localhost:3000/api/plane/all');
        setPlane(response.data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchTours();
  }, []);

  const images = {
    'boeing-737.png': require('@/assets/images/airplane/boeing-737.png'),
    'boeing-747.png': require('@/assets/images/airplane/boeing-747.png'),
    'airbus-380.png': require('@/assets/images/airplane/airbus-380.png'),
  };

  return (
    <List array={plane}>
      {({ item }) => (
        <View style={{ width: screenWidth - 52 }} className="mx-2.5 items-center">
          <View className="absolute left-0 top-0 ml-1 flex-row items-center gap-1">
            <PlaneIcon size={16} strokeWidth={1.5} />
            <Text className="text-sm">{item.name}</Text>
            <Text className="text-xs text-muted-foreground">({item.places} м.)</Text>
          </View>
          <View className="aspect-[4/2] px-5">
            <Image
              source={images[item.image as keyof typeof images]}
              resizeMode="cover"
              className="h-full w-full rounded-xl"
            />
          </View>
        </View>
      )}
    </List>
  );
};

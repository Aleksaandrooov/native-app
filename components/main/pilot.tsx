import { screenWidth } from '@/lib/screen';
import axios from 'axios';
import { PlaneIcon } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Image, Text, View } from 'react-native';
import { List } from './list';

interface Props {
  className?: string;
}

interface PilotItem {
  id: number;
  name: string;
  image: string;
  flights: number;
}

export const Pilot: React.FC<Props> = ({ className }) => {
  const [plane, setPlane] = React.useState<PilotItem[]>([]);

  useEffect(() => {
    async function fetchTours() {
      try {
        const response = await axios.get('http://localhost:3000/api/pilot/all');
        setPlane(response.data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchTours();
  }, []);

  const images = {
    'pilot1.png': require('@/assets/images/pilots/pilot1.png'),
    'pilot2.png': require('@/assets/images/pilots/pilot2.png'),
    'pilot3.png': require('@/assets/images/pilots/pilot3.png'),
    'pilot4.png': require('@/assets/images/pilots/pilot4.png'),
    'pilot5.png': require('@/assets/images/pilots/pilot5.png'),
  };

  return (
    <List array={plane}>
      {({ item }) => (
        <View style={{ width: screenWidth - 52 }} className="mx-2.5 items-center">
          <View className="absolute left-0 top-0 ml-1 flex-row items-center gap-1">
            <PlaneIcon size={16} strokeWidth={1.5} />
            <Text className="text-sm">{item.name}</Text>
            <Text className="text-xs text-muted-foreground">({item.flights} п.)</Text>
          </View>
          <View className="w-full py-4">
            <Image
              source={images[item.image as keyof typeof images]}
              resizeMode="contain"
              className="h-full w-full rounded-xl"
            />
          </View>
        </View>
      )}
    </List>
  );
};

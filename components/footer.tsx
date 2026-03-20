import { Link } from 'expo-router';
import { House, TicketsPlane, Heart, User } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';

interface Props {
  className?: string;
}

export const Footer: React.FC<Props> = ({ className }) => {
  return (
    <SafeAreaView className="bg-card">
      <View className="h-12 flex-row items-center justify-around border-t border-muted px-2 pt-2">
        <Link href={'/(main)'}>
          <View className="items-center gap-0.5">
            <House size={18} color="#737373" />
            <Text className="text-xs text-muted-foreground">Главная</Text>
          </View>
        </Link>
        <Link href={'/(main)/selection'}>
          <View className="items-center gap-0.5">
            <TicketsPlane size={18} />
            <Text className="text-xs">Подборка</Text>
          </View>
        </Link>
        <View className="items-center gap-0.5">
          <Heart size={18} color="#737373" />
          <Text className="text-xs text-muted-foreground">Избранное</Text>
        </View>
        <View className="items-center gap-0.5">
          <User size={18} color="#737373" />
          <Text className="text-xs text-muted-foreground">Профиль</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

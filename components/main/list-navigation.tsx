import React from 'react';
import { Animated, View } from 'react-native';
import { Skeleton } from '../ui/skeleton';
import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  classNameItem?: string;
  length?: number | null;
  scrollX: Animated.Value;
  itemWidth: number;
  minSize?: number;
  maxSize?: number;
}

export const ListNavigation: React.FC<Props> = ({
  length,
  scrollX,
  className,
  classNameItem,
  itemWidth,
  minSize = 6,
  maxSize = 18,
}) => {
  return (
    <View className={cn('absolute bottom-2.5 w-full flex-row justify-center gap-1', className)}>
      {length
        ? [...Array(length)].map((_, i) => {
            const inputRange = [(i - 1) * itemWidth, i * itemWidth, (i + 1) * itemWidth];

            const width = scrollX.interpolate({
              inputRange,
              outputRange: [
                i === 0 ? maxSize : minSize,
                maxSize,
                i === length - 1 ? maxSize : minSize,
              ],
              extrapolate: 'clamp',
            });

            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [i === 0 ? 1 : 0.4, 1, i === length - 1 ? 1 : 0.4],
              extrapolate: 'clamp',
            });

            return (
              <Animated.View
                key={i}
                style={[
                  {
                    width,
                    opacity,
                    height: minSize,
                  },
                ]}
                className={cn('rounded-full bg-black', classNameItem)}></Animated.View>
            );
          })
        : [...Array(3)].map((_, i) => (
            <Skeleton
              key={i}
              style={{ height: minSize, width: i === 0 ? maxSize : minSize }}
              className="rounded-full"
            />
          ))}
    </View>
  );
};

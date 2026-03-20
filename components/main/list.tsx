import { screenWidth } from '@/lib/screen';
import React, { PropsWithChildren, useRef } from 'react';
import { Animated, FlatList, ListRenderItem, Text, View } from 'react-native';
import { Skeleton } from '../ui/skeleton';
import { ListNavigation } from './list-navigation';

interface Props<T> {
  array: Array<T>;
  children: ListRenderItem<T>;
}

export const List = <T,>({ array, children }: Props<T>) => {
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View className="pb-2.5">
      <FlatList
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: false,
        })}
        data={array.length ? array : [...Array(1)]}
        horizontal
        pagingEnabled
        renderItem={
          array.length
            ? children
            : () => (
                <Skeleton
                  className="mx-2.5 mb-2.5 rounded-xl"
                  style={{ width: screenWidth - 52 }}
                />
              )
        }
        className="aspect-[4/2] flex-row overflow-hidden rounded-xl"
        showsHorizontalScrollIndicator={false}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50,
        }}
      />
      <ListNavigation length={array.length} scrollX={scrollX} itemWidth={screenWidth - 32} />
    </View>
  );
};

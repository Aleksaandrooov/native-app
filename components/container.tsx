import { cn } from '@/lib/utils';
import React, { PropsWithChildren } from 'react';
import { SafeAreaView } from 'react-native';

interface Props {
  className?: string;
}

export const Container: React.FC<Props & PropsWithChildren> = ({ className, children }) => {
  return <SafeAreaView className={cn('mx-4', className)}>{children}</SafeAreaView>;
};

declare module '@react-native-async-storage/async-storage';

declare module 'react-native-vector-icons/MaterialCommunityIcons' {
  import { ComponentType } from 'react';
  import { TextProps } from 'react-native';
  const Icon: ComponentType<
    TextProps & { name: string; size?: number; color?: string }
  >;
  export default Icon;
}

declare module '@react-navigation/native';
declare module '@react-navigation/native-stack';
declare module '@react-navigation/bottom-tabs';
// declare module 'react-native-gesture-handler';

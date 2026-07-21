import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const baseWidth = 390;
const baseHeight = 844;

export const scale = (value: number, isVertical = false): number => {
  const ratio = isVertical ? height / baseHeight : width / baseWidth;
  return ratio * value;
};
export const verticalScale = (value: number): number => (height / baseHeight) * value;
export const moderateScale = (value: number, factor = 0.5): number =>
  value + (scale(value) - value) * factor;

export const Metrics = {
  screenWidth: width,
  screenHeight: height,
  baseWidth,
  baseHeight
} as const;

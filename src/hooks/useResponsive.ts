import { useWindowDimensions } from "react-native";

import {
  breakpoints,
  spacing,
} from "@/theme/tokens";

export function useResponsive() {
  const {
    width,
    height,
    fontScale,
  } = useWindowDimensions();

  const isTablet =
    width >= breakpoints.tablet;

  const isLargeTablet =
    width >= breakpoints.largeTablet;

  const isLandscape = width > height;

  const columns =
    fontScale > 1.3
      ? 1
      : isLargeTablet
        ? 3
        : isTablet
          ? 2
          : 1;

  return {
    width,
    height,
    fontScale,

    isTablet,
    isLargeTablet,
    isLandscape,
    columns,

    horizontalPadding: isTablet
      ? spacing.xxl
      : spacing.xl,

    contentMaxWidth: 1000,
  };
}
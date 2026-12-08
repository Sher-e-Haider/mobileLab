import {
  StyleSheet,
  View,
} from "react-native";

import { Stack } from "expo-router";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";

import MotionDemo from "../components/MotionDemo";
import PanDemo from "../components/PanDemo";
import GestureDemo from "../components/GestureDemo";
import SwipeDemo from "../components/SwipeDemo";

import AppText from "@/components/ui/AppText";

import { useAppTheme } from "@/theme/ThemeProvider";
import { spacing, radius } from "@/theme/tokens";

export default function AnimationLabScreen() {
  const { colors } = useAppTheme();

  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scaleX: interpolate(
          scrollY.value,
          [0, 300],
          [0.05, 1],
          Extrapolation.CLAMP
        ),
      },
    ],
  }));

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <Stack.Screen
        options={{
          title: "Animation Lab",
          headerShown: true,
        }}
      />

      <View
        style={[
          styles.track,
          { backgroundColor: colors.border },
        ]}
      >
        <Animated.View
          style={[
            styles.indicator,
            {
              backgroundColor: colors.primary,
            },
            indicatorStyle,
          ]}
        />
      </View>

      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={styles.content}
      >
        <AppText variant="heading" weight="800">
          Animation Lab
        </AppText>

        <AppText color="secondary">
          Master smooth animations and native
          gesture interactions.
        </AppText>

        <MotionDemo />

        <PanDemo />

        <GestureDemo />

        <SwipeDemo />
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: spacing.lg,
    gap: spacing.xl,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
  },

  track: {
    height: 4,
    overflow: "hidden",
  },

  indicator: {
    height: 4,
    width: "100%",

    borderRadius: radius.full,

    transformOrigin: "left center",
  },
});
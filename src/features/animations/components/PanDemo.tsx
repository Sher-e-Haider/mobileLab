import { StyleSheet, View } from "react-native";

import {
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  cancelAnimation,
} from "react-native-reanimated";

import AppCard from "@/components/ui/AppCard";
import AppText from "@/components/ui/AppText";
import AppButton from "@/components/ui/AppButton";

import { useAppTheme } from "@/theme/ThemeProvider";
import { radius } from "@/theme/tokens";

export default function PanDemo() {
  const { colors } = useAppTheme();

  const translateX = useSharedValue(0);
  const startX = useSharedValue(0);
  const scale = useSharedValue(1);

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-15, 15])

    .onStart(() => {
      cancelAnimation(translateX);

      startX.value = translateX.value;

      scale.value = withSpring(1.1);
    })

    .onUpdate((event) => {
      const nextX =
        startX.value + event.translationX;

      translateX.value = Math.max(
        -60,
        Math.min(60, nextX)
      );
    })

    .onFinalize(() => {
      translateX.value = withSpring(0);
      scale.value = withSpring(1);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { scale: scale.value },
    ],
  }));

  return (
    <AppCard>
      <AppText variant="title" weight="700">
        Pan Gesture
      </AppText>

      <AppText color="secondary">
        Drag the box horizontally and release it.
      </AppText>

      <View
        style={[
          styles.stage,
          { backgroundColor: colors.background },
        ]}
      >
        <GestureDetector gesture={panGesture}>
          <Animated.View
            style={[
              styles.box,

              {
                backgroundColor: colors.primary,
              },

              animatedStyle,
            ]}
          >
            <AppText
              weight="700"
              style={{ color: colors.onPrimary }}
            >
              Drag
            </AppText>
          </Animated.View>
        </GestureDetector>
      </View>

      <AppButton
        title="Move Right"
        variant="outline"
        onPress={() => {
          translateX.value = withSpring(60);
        }}
      />

      <AppButton
        title="Reset Position"
        variant="ghost"
        onPress={() => {
          translateX.value = withSpring(0);
          scale.value = withSpring(1);
        }}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  stage: {
    height: 160,
    borderRadius: radius.lg,

    alignItems: "center",
    justifyContent: "center",

    overflow: "hidden",
  },

  box: {
    width: 70,
    height: 70,

    borderRadius: radius.lg,

    alignItems: "center",
    justifyContent: "center",
  },
});
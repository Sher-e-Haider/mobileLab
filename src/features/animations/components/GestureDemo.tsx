import { useState } from "react";

import {
  StyleSheet,
  View,
} from "react-native";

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

import {
  scheduleOnRN,
} from "react-native-worklets";

import AppCard from "@/components/ui/AppCard";
import AppText from "@/components/ui/AppText";
import AppButton from "@/components/ui/AppButton";

import { useAppTheme } from "@/theme/ThemeProvider";
import { radius } from "@/theme/tokens";

export default function GestureDemo() {
  const { colors } = useAppTheme();

  const scale = useSharedValue(1);
  const startScale = useSharedValue(1);

  const [message, setMessage] = useState(
    "Waiting for gesture..."
  );

  const pinch = Gesture.Pinch()
    .onStart(() => {
      cancelAnimation(scale);
      startScale.value = scale.value;
    })

    .onUpdate((event) => {
      scale.value = Math.max(
        1,
        Math.min(
          2,
          startScale.value * event.scale
        )
      );
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd((_event, success) => {
      if (!success) return;

      scale.value = withSpring(
        scale.value > 1.1 ? 1 : 2
      );

      scheduleOnRN(
        setMessage,
        "Double tap detected"
      );
    });

  const singleTap = Gesture.Tap()
    .onEnd((_event, success) => {
      if (!success) return;

      scheduleOnRN(
        setMessage,
        "Single tap detected"
      );
    });

  const longPress = Gesture.LongPress()
    .minDuration(600)
    .onStart(() => {
      scheduleOnRN(
        setMessage,
        "Long press detected"
      );
    });

  const taps = Gesture.Exclusive(
    doubleTap,
    singleTap
  );

  const pressGestures = Gesture.Race(
    longPress,
    taps
  );

  const composedGesture = Gesture.Simultaneous(
    pinch,
    pressGestures
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AppCard>
      <AppText variant="title" weight="700">
        Combined Gestures
      </AppText>

      <AppText color="secondary">
        Tap, double tap, pinch or long press
        the preview below.
      </AppText>

      <View
        style={[
          styles.stage,
          { backgroundColor: colors.background },
        ]}
      >
        <GestureDetector gesture={composedGesture}>
          <Animated.View
            style={[
              styles.preview,

              { backgroundColor: colors.primary },

              animatedStyle,
            ]}
          >
            <AppText
              weight="700"
              style={{ color: colors.onPrimary }}
            >
              Preview
            </AppText>
          </Animated.View>
        </GestureDetector>
      </View>

      <AppText
        color="primary"
        weight="600"
        accessibilityLiveRegion="polite"
      >
        {message}
      </AppText>

      <AppButton
        title="Zoom In"
        variant="outline"
        onPress={() => {
          scale.value = withSpring(2);
        }}
      />

      <AppButton
        title="Reset Zoom"
        variant="ghost"
        onPress={() => {
          scale.value = withSpring(1);
          setMessage("Zoom reset");
        }}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  stage: {
    height: 250,

    alignItems: "center",
    justifyContent: "center",

    borderRadius: radius.lg,
    overflow: "hidden",
  },

  preview: {
    width: 100,
    height: 100,

    borderRadius: radius.lg,

    alignItems: "center",
    justifyContent: "center",
  },
});
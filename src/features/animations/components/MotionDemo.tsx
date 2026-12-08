import { StyleSheet, View } from "react-native";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  Easing,
  ReduceMotion,
} from "react-native-reanimated";

import AppCard from "@/components/ui/AppCard";
import AppText from "@/components/ui/AppText";
import AppButton from "@/components/ui/AppButton";

import { useAppTheme } from "@/theme/ThemeProvider";
import { spacing, radius } from "@/theme/tokens";

export default function MotionDemo() {
  const { colors } = useAppTheme();

  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,

    transform: [
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));

  const handleTiming = () => {
    scale.value = withSequence(
      withTiming(1.5, {
        duration: 350,
        easing: Easing.inOut(Easing.cubic),
        reduceMotion: ReduceMotion.System,
      }),

      withTiming(1, {
        duration: 350,
        reduceMotion: ReduceMotion.System,
      })
    );
  };

  const handleSpring = () => {
    scale.value = withSequence(
      withSpring(1.5, {
        damping: 12,
        stiffness: 180,
        mass: 1,
        reduceMotion: ReduceMotion.System,
      }),

      withSpring(1)
    );
  };

  const handleRotate = () => {
    rotation.value = withTiming(
      rotation.value + 360,
      { duration: 600 }
    );
  };

  const handleFade = () => {
    opacity.value = withSequence(
      withTiming(0.15, { duration: 300 }),
      withTiming(1, { duration: 300 })
    );
  };

  return (
    <AppCard>
      <AppText variant="title" weight="700">
        Timing and Spring
      </AppText>

      <View style={styles.stage}>
        <Animated.View
          style={[
            styles.box,
            { backgroundColor: colors.primary },
            animatedStyle,
          ]}
        >
          <AppText
            weight="700"
            style={{ color: colors.onPrimary }}
          >
            Motion
          </AppText>
        </Animated.View>
      </View>

      <AppButton
        title="Timing Animation"
        onPress={handleTiming}
      />

      <AppButton
        title="Spring Animation"
        variant="outline"
        onPress={handleSpring}
      />

      <AppButton
        title="Rotate"
        variant="secondary"
        onPress={handleRotate}
      />

      <AppButton
        title="Fade"
        variant="ghost"
        onPress={handleFade}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  stage: {
    height: 190,
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    width: 100,
    height: 100,
    borderRadius: radius.lg,

    justifyContent: "center",
    alignItems: "center",

    marginVertical: spacing.lg,
  },
});
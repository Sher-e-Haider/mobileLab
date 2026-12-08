import type { ReactNode } from "react";

import {
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import { useAppTheme } from "@/theme/ThemeProvider";
import { useResponsive } from "@/hooks/useResponsive";
import { spacing } from "@/theme/tokens";

import AppText from "./AppText";

type ScreenProps = {
  title: string;
  description?: string;
  children?: ReactNode;

  bottomInset?: boolean;
};

export default function Screen({
  title,
  description,
  children,
  bottomInset = false,
}: ScreenProps) {
  const { colors } = useAppTheme();

  const {
    horizontalPadding,
    contentMaxWidth,
  } = useResponsive();

  return (
    <SafeAreaView
      edges={
        bottomInset
          ? ["left", "right", "bottom"]
          : ["left", "right"]
      }
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scroll}
      >
        <View
          style={[
            styles.content,
            {
              paddingHorizontal: horizontalPadding,
              maxWidth: contentMaxWidth,
            },
          ]}
        >
          <AppText
            variant="heading"
            weight="800"
          >
            {title}
          </AppText>

          {description && (
            <AppText color="secondary">
              {description}
            </AppText>
          )}

          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
  },

  content: {
    width: "100%",
    alignSelf: "center",

    paddingVertical: spacing.xl,
    gap: spacing.lg,
  },
});
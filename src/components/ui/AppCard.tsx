import {
  View,
  StyleSheet,
  type ViewProps,
} from "react-native";

import { useAppTheme } from "@/theme/ThemeProvider";

import {
  radius,
  spacing,
} from "@/theme/tokens";

export default function AppCard({
  children,
  style,
  ...props
}: ViewProps) {
  const { colors } = useAppTheme();

  return (
    <View
      {...props}
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.sm,
  },
});
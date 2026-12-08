import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
} from "react-native";

import { useAppTheme } from "@/theme/ThemeProvider";

import {
  radius,
  spacing,
} from "@/theme/tokens";

import AppText from "./AppText";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger"
  | "ghost";

type AppButtonProps = Omit<
  PressableProps,
  "children" | "style"
> & {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
};

export default function AppButton({
  title,
  variant = "primary",
  loading = false,
  disabled = false,
  ...props
}: AppButtonProps) {
  const { colors } = useAppTheme();

  const isDisabled = disabled || loading;

  const variants = {
    primary: {
      background: colors.primary,
      text: colors.onPrimary,
      border: colors.primary,
    },

    secondary: {
      background: colors.surface,
      text: colors.text,
      border: colors.border,
    },

    outline: {
      background: "transparent",
      text: colors.primary,
      border: colors.primary,
    },

    danger: {
      background: colors.danger,
      text: colors.onDanger,
      border: colors.danger,
    },

    ghost: {
      background: "transparent",
      text: colors.primary,
      border: "transparent",
    },
  };

  const selected = variants[variant];

  const background = isDisabled
    ? colors.disabled
    : selected.background;

  const textColor = isDisabled
    ? colors.disabledText
    : selected.text;

  return (
    <Pressable
      {...props}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={
        props.accessibilityLabel ?? title
      }
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: background,

          borderColor: isDisabled
            ? colors.disabled
            : selected.border,

          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <AppText
          weight="600"
          style={{
            color: textColor,
            textAlign: "center",
          }}
        >
          {title}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radius.md,

    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,

    alignItems: "center",
    justifyContent: "center",
  },
});
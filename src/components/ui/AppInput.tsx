import { useState } from "react";

import {
  TextInput,
  View,
  StyleSheet,
  type TextInputProps,
} from "react-native";

import { useAppTheme } from "@/theme/ThemeProvider";

import {
  spacing,
  radius,
  typography,
} from "@/theme/tokens";

import AppText from "./AppText";

type AppInputProps = TextInputProps & {
  label: string;
  error?: string;
};

export default function AppInput({
  label,
  error,
  style,
  onFocus,
  onBlur,
  ...props
}: AppInputProps) {
  const { colors } = useAppTheme();

  const [focused, setFocused] =
    useState(false);

  const borderColor = error
    ? colors.danger
    : focused
      ? colors.primary
      : colors.border;

  return (
    <View style={styles.container}>
      <AppText
        variant="small"
        weight="600"
      >
        {label}
      </AppText>

      <TextInput
        {...props}
        accessibilityLabel={
          props.accessibilityLabel ?? label
        }
        placeholderTextColor={
          colors.placeholder
        }
        selectionColor={colors.primary}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor,
          },
          style,
        ]}
      />

      {!!error && (
        <AppText
          variant="caption"
          color="danger"
          accessibilityLiveRegion="polite"
        >
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },

  input: {
    minHeight: 50,

    borderWidth: 1,
    borderRadius: radius.md,

    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,

    fontSize: typography.body,
  },
});
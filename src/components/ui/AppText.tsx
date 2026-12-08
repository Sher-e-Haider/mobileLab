import {
  Text,
  type TextProps,
} from "react-native";

import { useAppTheme } from "@/theme/ThemeProvider";
import { typography } from "@/theme/tokens";

type TextVariant = keyof typeof typography;

type AppTextProps = TextProps & {
  variant?: TextVariant;
  color?: "default" | "secondary" | "primary"
    | "success" | "danger";

  weight?: "400" | "500" | "600" | "700" | "800";
};

export default function AppText({
  variant = "body",
  color = "default",
  weight = "400",
  style,
  ...props
}: AppTextProps) {
  const { colors } = useAppTheme();

  const textColors = {
    default: colors.text,
    secondary: colors.textSecondary,
    primary: colors.primary,
    success: colors.success,
    danger: colors.danger,
  };

  return (
    <Text
      {...props}
      style={[
        {
          color: textColors[color],
          fontSize: typography[variant],
          fontWeight: weight,
          lineHeight: Math.round(
            typography[variant] * 1.4
          ),
        },
        style,
      ]}
    />
  );
}
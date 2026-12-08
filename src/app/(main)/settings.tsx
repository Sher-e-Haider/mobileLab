import { View } from "react-native";
import { useRouter } from "expo-router";

import {
  useAppTheme,
  type ThemeMode,
} from "@/theme/ThemeProvider";

import { spacing } from "@/theme/tokens";

import Screen from "@/components/ui/Screen";
import AppCard from "@/components/ui/AppCard";
import AppText from "@/components/ui/AppText";
import AppButton from "@/components/ui/AppButton";

const themeOptions: {
  label: string;
  value: ThemeMode;
}[] = [
  {
    label: "System Default",
    value: "system",
  },
  {
    label: "Light Mode",
    value: "light",
  },
  {
    label: "Dark Mode",
    value: "dark",
  },
];

export default function SettingsScreen() {
  const router = useRouter();

  const { mode, setMode } = useAppTheme();

  return (
    <Screen
      title="Settings"
      description="Manage application preferences."
      bottomInset
    >
      <AppCard>
        <AppText
          variant="subtitle"
          weight="700"
        >
          Appearance
        </AppText>

        <AppText
          variant="small"
          color="secondary"
        >
          Choose your preferred color theme.
        </AppText>

        <View style={{ gap: spacing.sm }}>
          {themeOptions.map((option) => (
            <AppButton
              key={option.value}
              title={
                mode === option.value
                  ? `${option.label} ✓`
                  : option.label
              }
              variant={
                mode === option.value
                  ? "primary"
                  : "outline"
              }
              accessibilityState={{
                selected: mode === option.value,
              }}
              onPress={() =>
                setMode(option.value)
              }
            />
          ))}
        </View>
      </AppCard>

      <AppButton
        title="Go to Dashboard"
        onPress={() => router.navigate("/")}
      />
    </Screen>
  );
}
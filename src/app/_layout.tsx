import { Stack } from "expo-router";

import {
  ThemeProvider,
  DarkTheme,
  DefaultTheme,
} from "expo-router/react-navigation";

import { StatusBar } from "expo-status-bar";

import {
  GestureHandlerRootView,
} from "react-native-gesture-handler";

import {
  BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";

import {
  KeyboardProvider,
} from "react-native-keyboard-controller";

import {
  AppThemeProvider,
  useAppTheme,
} from "@/theme/ThemeProvider";

export const unstable_settings = {
  anchor: "(main)",
};

function RootNavigator() {
  const { colors, isDark } = useAppTheme();

  const baseTheme =
    isDark ? DarkTheme : DefaultTheme;

  const navigationTheme = {
    ...baseTheme,

    colors: {
      ...baseTheme.colors,

      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.danger,
    },
  };

  return (
    <ThemeProvider value={navigationTheme}>
      <BottomSheetModalProvider>
        <StatusBar
          style={isDark ? "light" : "dark"}
        />

        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: colors.background,
            },
          }}
        >
          <Stack.Screen name="(main)" />

          <Stack.Screen
            name="modal"
            options={{
              presentation: "modal",
              headerShown: true,
              title: "Quick Actions",
            }}
          />
        </Stack>
      </BottomSheetModalProvider>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <AppThemeProvider>
          <RootNavigator />
        </AppThemeProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
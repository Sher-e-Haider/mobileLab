import { Drawer } from "expo-router/drawer";

import {
  useAppTheme,
} from "@/theme/ThemeProvider";

export default function MainLayout() {
  const { colors } = useAppTheme();

  return (
    <Drawer
      //initialRouteName="(tabs)"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
        },

        headerTintColor: colors.text,
        headerShadowVisible: false,

        drawerActiveTintColor: colors.onPrimary,
        drawerActiveBackgroundColor:
          colors.primary,

        drawerInactiveTintColor:
          colors.textSecondary,

        drawerStyle: {
          width: 280,
          backgroundColor: colors.surface,
        },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: "MobileLab",
          drawerLabel: "Dashboard",
        }}
      />

      <Drawer.Screen
        name="settings"
        options={{
          title: "Settings",
          drawerLabel: "Settings",
        }}
      />
    </Drawer>
  );
}
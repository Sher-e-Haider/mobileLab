import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import type { ReactNode } from "react";
import { useColorScheme } from "react-native";

import {
  lightColors,
  darkColors,
  type ThemeColors,
} from "./colors";

export type ThemeMode =
  | "system"
  | "light"
  | "dark";

type ThemeContextType = {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext =
  createContext<ThemeContextType | undefined>(
    undefined
  );

export function AppThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const systemScheme = useColorScheme();

  const [mode, setMode] =
    useState<ThemeMode>("system");

  const isDark =
    mode === "system"
      ? systemScheme === "dark"
      : mode === "dark";

  const value = useMemo(
    () => ({
      mode,
      isDark,
      colors: isDark ? darkColors : lightColors,
      setMode,
    }),
    [mode, isDark]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useAppTheme must be used inside AppThemeProvider"
    );
  }

  return context;
}
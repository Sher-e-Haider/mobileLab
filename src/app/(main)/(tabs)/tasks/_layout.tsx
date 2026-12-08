import { Stack } from "expo-router";

export const unstable_settings = {
  anchor: "index",
};

export default function TasksLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="index" />

      <Stack.Screen name="[id]" />
    </Stack>
  );
}
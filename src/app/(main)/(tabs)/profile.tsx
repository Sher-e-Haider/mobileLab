import { useRouter } from "expo-router";

import Screen from "@/components/ui/Screen";
import AppButton from "@/components/ui/AppButton";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <Screen
      title="Profile"
      description="Manage your profile and learning labs."
    >
      <AppButton
        title="Account Settings"
        onPress={() =>
          router.navigate("/settings")
        }
      />

      <AppButton
        title="Quick Actions"
        variant="outline"
        onPress={() =>
          router.push("/modal")
        }
      />

      <AppButton
        title="List Performance Lab"
        onPress={() =>
          router.push("/lists")
        }
      />

      <AppButton
        title="Animation Lab"
        onPress={() =>
          router.push("/animations")
        }
      />

      <AppButton
        title="Forms & Overlays Lab"
        onPress={() =>
          router.push("/overlays")
        }
      />
    </Screen>
  );
}
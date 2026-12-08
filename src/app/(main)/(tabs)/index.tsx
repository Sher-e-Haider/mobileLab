import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Alert,
  View,
} from "react-native";

import { useRouter } from "expo-router";

import { useResponsive } from "@/hooks/useResponsive";
import { spacing } from "@/theme/tokens";

import Screen from "@/components/ui/Screen";
import AppText from "@/components/ui/AppText";
import AppCard from "@/components/ui/AppCard";
import AppButton from "@/components/ui/AppButton";
import AppInput from "@/components/ui/AppInput";

export default function HomeScreen() {
  const router = useRouter();

  const { isTablet, fontScale } =
    useResponsive();

  const useRow =
    isTablet && fontScale <= 1.3;

  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const timerRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSubmit = () => {
    if (loading) return;

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setError("");
    setLoading(true);

    // Simulate an asynchronous operation
    timerRef.current = setTimeout(() => {
      timerRef.current = null;

      setLoading(false);

      Alert.alert(
        "Success",
        `Welcome, ${name.trim()}!`
      );
    }, 1500);
  };

  return (
    <Screen
      title="Design System"
      description="Reusable mobile UI components."
    >
      <View
        style={{
          flexDirection: useRow
            ? "row"
            : "column",

          gap: spacing.md,
        }}
      >
        <AppCard
          style={useRow ? { flex: 1 } : undefined}
        >
          <AppText color="secondary">
            Commercial Projects
          </AppText>

          <AppText
            variant="display"
            weight="800"
            color="primary"
          >
            05
          </AppText>
        </AppCard>

        <AppCard
          style={useRow ? { flex: 1 } : undefined}
        >
          <AppText color="secondary">
            Learning Phases
          </AppText>

          <AppText
            variant="display"
            weight="800"
            color="primary"
          >
            06
          </AppText>
        </AppCard>
      </View>

      <AppCard>
        <AppText
          variant="title"
          weight="700"
        >
          Form Components
        </AppText>

        <AppInput
          label="Full Name"
          placeholder="Enter your name"
          value={name}
          error={error}
          editable={!loading}
          onChangeText={(value) => {
            setName(value);

            if (error) setError("");
          }}
        />

        <AppButton
          title="Submit"
          loading={loading}
          onPress={handleSubmit}
        />
      </AppCard>

      <AppCard>
        <AppText
          variant="title"
          weight="700"
        >
          Button Variants
        </AppText>

        <AppButton
          title="Primary Button"
          onPress={() =>
            Alert.alert("Primary Button")
          }
        />

        <AppButton
          title="Secondary Button"
          variant="secondary"
          onPress={() =>
            Alert.alert("Secondary Button")
          }
        />

        <AppButton
          title="Outline Button"
          variant="outline"
          onPress={() =>
            Alert.alert("Outline Button")
          }
        />

        <AppButton
          title="Danger Button"
          variant="danger"
          onPress={() =>
            Alert.alert("Danger Button")
          }
        />

        <AppButton
          title="Ghost Button"
          variant="ghost"
          onPress={() =>
            Alert.alert("Ghost Button")
          }
        />

        <AppButton
          title="Disabled Button"
          disabled
        />
      </AppCard>

      <AppButton
        title="Open Tasks"
        onPress={() => router.navigate("/tasks")}
      />

      <AppButton
        title="Open Task 101"
        variant="outline"
        onPress={() =>
          router.push({
            pathname: "/tasks/[id]",
            params: {
              id: "101",
              source: "home",
            },
          })
        }
      />

      <AppButton
        title="Open Profile"
        variant="outline"
        onPress={() => router.navigate("/profile")}
      />

      <AppButton
        title="Open Theme Settings"
        variant="outline"
        onPress={() =>
          router.navigate("/settings")
        }
      />

      <AppButton
        title="Open Modal"
        variant="secondary"
        onPress={() => router.push("/modal")}
      />
    </Screen>
  );
}
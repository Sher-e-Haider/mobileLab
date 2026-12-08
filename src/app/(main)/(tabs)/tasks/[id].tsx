import {
  useLocalSearchParams,
  useRouter,
} from "expo-router";

import {
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Screen from "@/components/ui/Screen";

export default function TaskDetailsScreen() {
  const router = useRouter();

  const { id, source } = useLocalSearchParams<{
    id: string;
    source?: string;
  }>();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/tasks");
    }
  };

  return (
    <Screen title="Task Details">
      <View style={styles.card}>
        <Text style={styles.label}>
          Task ID
        </Text>

        <Text style={styles.value}>
          {id}
        </Text>

        <Text style={styles.label}>
          Navigation Source
        </Text>

        <Text style={styles.value}>
          {source ?? "Direct navigation"}
        </Text>
      </View>

      <Button
        title="Go Back"
        onPress={handleBack}
      />

      <Button
        title="Push Another Task"
        onPress={() =>
          router.push({
            pathname: "/tasks/[id]",
            params: {
              id: id === "102" ? "103" : "102",
              source: "task-details",
            },
          })
        }
      />

      <Button
        title="Replace With Home"
        onPress={() => router.replace("/")}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    gap: 8,
  },

  label: {
    fontSize: 14,
    color: "#64748B",
  },

  value: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 12,
  },
});
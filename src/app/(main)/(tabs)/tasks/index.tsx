import { Link } from "expo-router";

import {
  Pressable,
  StyleSheet,
  Text,
} from "react-native";

import Screen from "@/components/ui/Screen";

const tasks = [
  {
    id: "101",
    title: "Learn Expo Router",
  },
  {
    id: "102",
    title: "Implement Native Features",
  },
  {
    id: "103",
    title: "Build Commercial Applications",
  },
];

export default function TasksScreen() {
  return (
    <Screen
      title="Tasks"
      description="Select a task to view its details."
    >
      {tasks.map((task) => (
        <Link
          key={task.id}
          href={{
            pathname: "/tasks/[id]",
            params: {
              id: task.id,
              source: "task-list",
            },
          }}
          asChild
        >
          <Pressable style={styles.card}>
            <Text style={styles.id}>
              TASK #{task.id}
            </Text>

            <Text style={styles.title}>
              {task.title}
            </Text>
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  id: {
    fontSize: 12,
    color: "#2563EB",
    fontWeight: "600",
  },

  title: {
    fontSize: 17,
    color: "#0F172A",
    fontWeight: "600",
    marginTop: 8,
  },
});
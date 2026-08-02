import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTasks } from "../context/TaskContext";

export default function DetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { tasks, updateTask } = useTasks();

  const task = tasks.find((t) => t.id === Number(id));

  const [editTitle, setEditTitle] = useState("");
  const [editPriority, setEditPriority] = useState<"low" | "medium" | "high">(
    "medium",
  );

  useEffect(() => {
    if (task) {
      setEditTitle(task.title);
      setEditPriority(task.priority);
    }
  }, [task]);

  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Task not found</Text>
          <Pressable style={styles.button} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Task Details</Text>
        <Text style={styles.detailText}>Title: {task.title}</Text>
        <Text style={styles.detailText}>
          Status: {task.completed ? "Completed" : "Active"}
        </Text>
        <Text style={styles.detailText}>
          Priority: {task.priority || "medium"}
        </Text>

        <TextInput
          style={styles.input}
          value={editTitle}
          onChangeText={setEditTitle}
          placeholder="Task title"
        />

        <View style={styles.priorityTabs}>
          <Pressable
            style={[
              styles.priorityTab,
              editPriority === "low" && styles.selectedPriority,
            ]}
            onPress={() => setEditPriority("low")}
          >
            <Text
              style={[
                styles.priorityTabText,
                editPriority === "low" && styles.selectedPriorityText,
              ]}
            >
              Low
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.priorityTab,
              editPriority === "medium" && styles.selectedPriority,
            ]}
            onPress={() => setEditPriority("medium")}
          >
            <Text
              style={[
                styles.priorityTabText,
                editPriority === "medium" && styles.selectedPriorityText,
              ]}
            >
              Medium
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.priorityTab,
              editPriority === "high" && styles.selectedPriority,
            ]}
            onPress={() => setEditPriority("high")}
          >
            <Text
              style={[
                styles.priorityTabText,
                editPriority === "high" && styles.selectedPriorityText,
              ]}
            >
              High
            </Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.saveButton}
          onPress={() => {
            if (!task) return;

            if (editTitle.trim() === "") return;

            updateTask(task.id, editTitle, editPriority);
          }}
        >
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Back to List</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E0F2FE",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#0369A1",
  },
  detailText: {
    fontSize: 16,
    color: "#0F172A",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#BAE6FD",
    backgroundColor: "#F0F9FF",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginTop: 15,
    marginBottom: 10,
    color: "#0F172A",
  },
  priorityTabs: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    gap: 8,
  },
  priorityTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#BAE6FD",
    backgroundColor: "#F8FAFC",
  },
  selectedPriority: {
    backgroundColor: "#0284C7",
    borderColor: "#0284C7",
  },
  priorityTabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#64748B",
  },
  selectedPriorityText: {
    color: "#FFFFFF",
  },

  saveButton: {
    marginTop: 20,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#0284C7",
    alignItems: "center",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#64748B",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
});

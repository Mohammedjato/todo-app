import TaskItem from "@/components/TaskItem";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTasks } from "../context/TaskContext";

export default function HomeScreen() {
  const router = useRouter();
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();

  const [taskTitle, setTaskTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [priorityFilter, setPriorityFilter] = useState<
    "all" | "low" | "medium" | "high"
  >("all");

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesStatus && matchesPriority;
  });

  const handleAddTask = () => {
    if (taskTitle.trim() === "") {
      return;
    }

    addTask(taskTitle, priority);
    setTaskTitle("");
    setPriority("medium");
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>My To-Do List</Text>

        {/* Task Title Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter a task"
          value={taskTitle}
          onChangeText={setTaskTitle}
        />

        {/* Priority Selector */}
        <Text style={styles.priorityLabel}>Priority</Text>
        <View style={styles.priorityTabs}>
          <Pressable
            style={[
              styles.priorityTab,
              priority === "low" && styles.selectedPriority,
            ]}
            onPress={() => setPriority("low")}
          >
            <Text
              style={[
                styles.priorityTabText,
                priority === "low" && styles.selectedPriorityText,
              ]}
            >
              Low
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.priorityTab,
              priority === "medium" && styles.selectedPriority,
            ]}
            onPress={() => setPriority("medium")}
          >
            <Text
              style={[
                styles.priorityTabText,
                priority === "medium" && styles.selectedPriorityText,
              ]}
            >
              Medium
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.priorityTab,
              priority === "high" && styles.selectedPriority,
            ]}
            onPress={() => setPriority("high")}
          >
            <Text
              style={[
                styles.priorityTabText,
                priority === "high" && styles.selectedPriorityText,
              ]}
            >
              High
            </Text>
          </Pressable>
        </View>

        {/* Add Task Button */}
        <Pressable style={styles.button} onPress={handleAddTask}>
          <Text style={styles.buttonText}>Add Task</Text>
        </Pressable>

        {/* Status Filter Tabs */}
        <View style={styles.filterTabs}>
          <Pressable
            style={[
              styles.filterTab,
              filter === "all" && styles.selectedFilter,
            ]}
            onPress={() => setFilter("all")}
          >
            <Text
              style={[
                styles.filterText,
                filter === "all" && styles.selectedFilterText,
              ]}
            >
              All
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.filterTab,
              filter === "active" && styles.selectedFilter,
            ]}
            onPress={() => setFilter("active")}
          >
            <Text
              style={[
                styles.filterText,
                filter === "active" && styles.selectedFilterText,
              ]}
            >
              Active
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.filterTab,
              filter === "completed" && styles.selectedFilter,
            ]}
            onPress={() => setFilter("completed")}
          >
            <Text
              style={[
                styles.filterText,
                filter === "completed" && styles.selectedFilterText,
              ]}
            >
              Completed
            </Text>
          </Pressable>
        </View>

        {/* Priority Filter Tabs */}
        <View style={styles.priorityFilterTabs}>
          <Pressable
            style={[
              styles.priorityFilterTab,
              priorityFilter === "all" && styles.selectedPriorityFilter,
            ]}
            onPress={() => setPriorityFilter("all")}
          >
            <Text
              style={[
                styles.filterText,
                priorityFilter === "all" && styles.selectedFilterText,
              ]}
            >
              All
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.priorityFilterTab,
              priorityFilter === "low" && styles.selectedPriorityFilter,
            ]}
            onPress={() => setPriorityFilter("low")}
          >
            <Text
              style={[
                styles.filterText,
                priorityFilter === "low" && styles.selectedFilterText,
              ]}
            >
              Low
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.priorityFilterTab,
              priorityFilter === "medium" && styles.selectedPriorityFilter,
            ]}
            onPress={() => setPriorityFilter("medium")}
          >
            <Text
              style={[
                styles.filterText,
                priorityFilter === "medium" && styles.selectedFilterText,
              ]}
            >
              Medium
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.priorityFilterTab,
              priorityFilter === "high" && styles.selectedPriorityFilter,
            ]}
            onPress={() => setPriorityFilter("high")}
          >
            <Text
              style={[
                styles.filterText,
                priorityFilter === "high" && styles.selectedFilterText,
              ]}
            >
              High
            </Text>
          </Pressable>
        </View>

        {/* Task Summary Display */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryText}>
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"} ·{" "}
            {completedCount} completed · {remainingCount} remaining
          </Text>
        </View>

        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onViewDetails={() => router.push(`/details?id=${item.id}`)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No tasks found</Text>
              <Text style={styles.emptyText}>
                Try changing your filters or add a new task.
              </Text>
            </View>
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
        />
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
    maxHeight: "80%",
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
  input: {
    borderWidth: 1,
    borderColor: "#BAE6FD",
    backgroundColor: "#F0F9FF",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 10,
    color: "#0F172A",
  },
  priorityLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 8,
  },
  priorityTabs: {
    flexDirection: "row",
    marginBottom: 15,
  },
  priorityTab: {
    flex: 1,
    paddingVertical: 9,
    marginHorizontal: 3,
    borderRadius: 8,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
  },
  selectedPriority: {
    backgroundColor: "#0284C7",
    borderWidth: 1,
    borderColor: "#0284C7",
  },
  priorityTabText: {
    fontWeight: "600",
    color: "#334155",
  },
  selectedPriorityText: {
    color: "#FFFFFF",
  },
  button: {
    backgroundColor: "#0284C7",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
  filterTabs: {
    flexDirection: "row",
    marginBottom: 10,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 3,
    borderRadius: 8,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
  },
  // 🚀 Selected Button Container Styles
  selectedFilter: {
    backgroundColor: "#0284C7",
    borderWidth: 1,
    borderColor: "#0284C7",
  },
  priorityFilterTabs: {
    flexDirection: "row",
    marginBottom: 15,
  },
  priorityFilterTab: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 2,
    borderRadius: 8,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
  },
  selectedPriorityFilter: {
    backgroundColor: "#0284C7",
    borderWidth: 1,
    borderColor: "#0284C7",
  },
  // 🚀 Filter Text Styles
  filterText: {
    fontWeight: "600",
    fontSize: 13,
    color: "#334155",
  },
  selectedFilterText: {
    color: "#FFFFFF",
  },
  summaryContainer: {
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  summaryText: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "600",
  },
  separator: {
    height: 10,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
  },
});
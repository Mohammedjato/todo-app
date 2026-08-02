import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onViewDetails: () => void;
}

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  onViewDetails,
}: TaskItemProps) {
  return (
    <View style={styles.taskCard}>
      <View style={styles.row}>
        {/* Toggle Checkbox */}
        <Pressable
          style={[styles.checkbox, task.completed && styles.checked]}
          onPress={() => onToggle(task.id)}
        >
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </Pressable>

        {/* Task Title & Details Trigger */}
        <Pressable style={styles.textContainer} onPress={onViewDetails}>
          <Text
            style={[styles.taskText, task.completed && styles.completedText]}
          >
            {task.title}
          </Text>

          {/* Priority Badge */}
          <View
            style={[
              styles.priorityBadge,
              task.priority === "low" && styles.lowPriorityBadge,
              task.priority === "medium" && styles.mediumPriorityBadge,
              task.priority === "high" && styles.highPriorityBadge,
            ]}
          >
            <Text style={styles.priorityBadgeText}>
              {(task.priority ?? "medium").toUpperCase()}
            </Text>
          </View>
        </Pressable>

        {/* Delete Button */}
        <Pressable
          style={styles.deleteButton}
          onPress={() => onDelete(task.id)}
        >
          <Text style={styles.deleteText}>✕</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    padding: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#0284C7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  checked: {
    backgroundColor: "#0284C7",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  textContainer: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    color: "#0F172A",
    fontWeight: "500",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },
  priorityBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 6,
  },
  lowPriorityBadge: {
    backgroundColor: "#DCFCE7",
  },
  mediumPriorityBadge: {
    backgroundColor: "#FEF3C7",
  },
  highPriorityBadge: {
    backgroundColor: "#FEE2E2",
  },
  priorityBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#334155",
  },
  deleteButton: {
    padding: 6,
    marginLeft: 8,
  },
  deleteText: {
    color: "#EF4444",
    fontSize: 16,
    fontWeight: "600",
  },
});
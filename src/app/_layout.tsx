import ErrorBoundary from "@/components/ErrorBoundary";
import { TaskProvider } from "@/context/TaskContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <TaskProvider>
        <Stack />
      </TaskProvider>
    </ErrorBoundary>
  );
}

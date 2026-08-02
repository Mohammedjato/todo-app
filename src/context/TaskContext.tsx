import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task } from "../types/Task";

type TaskContextType = {
  tasks: Task[];
  addTask: (title: string, priority?: "low" | "medium" | "high") => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  updateTask: (
    id: number,
    title: string,
    priority: "low" | "medium" | "high"
  ) => void;
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const dummyTasks: Task[] = [
  { id: 1, title: "Learn React Native", completed: false, priority: "high" },
  { id: 2, title: "Build a Task App", completed: true, priority: "medium" },
  { id: 3, title: "Master FlatList", completed: false, priority: "low" },
];

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const hasLoaded = useRef(false);


  useEffect(() => {
    const loadTasks = async () => {
      try {
        const savedTasks = await AsyncStorage.getItem("tasks");

        if (savedTasks) {
          setTasks(JSON.parse(savedTasks));
        } else {
          setTasks(dummyTasks);
        }
      } catch (error) {
        console.log("Failed to load tasks:", error);
        setTasks(dummyTasks);
      } finally {
        hasLoaded.current = true;
      }
    };

    loadTasks();
  }, []);

 
  useEffect(() => {
    const saveTasks = async () => {
      try {
        await AsyncStorage.setItem("tasks", JSON.stringify(tasks));
      } catch (error) {
        console.log("Failed to save tasks:", error);
      }
    };

    if (hasLoaded.current) {
      saveTasks();
    }
  }, [tasks]);

  const addTask = (
    title: string,
    priority: "low" | "medium" | "high" = "medium"
  ) => {
    if (!title.trim()) return;
    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Date.now(),
        title: title.trim(),
        completed: false,
        priority,
      },
    ]);
  };

  const toggleTask = (id: number) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  };

  const updateTask = (
    id: number,
    title: string,
    priority: "low" | "medium" | "high"
  ) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              title: title.trim(),
              priority,
            }
          : task
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        updateTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}
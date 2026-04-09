import { createContext, useContext, useMemo, useCallback } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useLocalStorage("filter", "all");
  const [theme, setTheme] = useLocalStorage("theme", "light");

  const addTask = useCallback(
    (text) => {
      const trimmedText = text.trim();

      if (!trimmedText) {
        return false;
      }

      const newTask = {
        id: Date.now().toString(),
        text: trimmedText,
        completed: false,
      };

      setTasks((prevTasks) => [newTask, ...prevTasks]);
      return true;
    },
    [setTasks]
  );

  const toggleTask = useCallback(
    (id) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id) => {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    },
    [setTasks]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }, [setTheme]);

  const filteredTasks = useMemo(() => {
    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    if (filter === "pending") {
      return tasks.filter((task) => !task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  const reorderTasks = useCallback(
    (startIndex, endIndex) => {
      const updatedTasks = [...tasks];
      const [removed] = updatedTasks.splice(startIndex, 1);
      updatedTasks.splice(endIndex, 0, removed);
      setTasks(updatedTasks);
    },
    [tasks, setTasks]
  );

  const value = {
    tasks,
    filter,
    setFilter,
    theme,
    toggleTheme,
    addTask,
    toggleTask,
    deleteTask,
    filteredTasks,
    reorderTasks,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTaskContext() {
  return useContext(TaskContext);
}
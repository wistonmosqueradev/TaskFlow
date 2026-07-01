import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type TaskStatus = "pendiente" | "en-progreso" | "completada";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

interface TasksState {
  tasks: Task[];
  addTask: (task: Omit<Task, "id">) => void;
  removeTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Omit<Task, "id">>) => void;
  clearTasks: () => void;
}

const createTaskId = () => Math.random().toString(36).slice(2, 10);

export const useTasksStore = create<TasksState>()(
  persist(
    (set) => ({
      tasks: [],
      addTask: (task) =>
        set((state) => ({ tasks: [...state.tasks, { ...task, id: createTaskId() }], })),
      removeTask: (id) =>
        set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)),
        })),
      clearTasks: () => set({ tasks: [] }),
    }),
    {
      name: "task-flow-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

 

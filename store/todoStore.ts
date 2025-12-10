import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
}

interface TodoStore {
  todos: Todo[];
  addTodo: (title: string, description?: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set, get) => ({
      todos: [],
      addTodo: (title, description) => {
        const newTodo: Todo = {
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title: title.trim(),
          description: description?.trim() || "",
          completed: false,
          createdAt: new Date().toISOString(),
        };
        set({ todos: [newTodo, ...get().todos] });
      },

      deleteTodo: (id) => {
        set({ todos: get().todos.filter((todo) => todo.id !== id) });
      },

      toggleTodo: (id) => {
        set({
          todos: get().todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        });
      },
    }),
    {
      name: "todo-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ todos: state.todos }), // Only save todos data
    }
  )
);

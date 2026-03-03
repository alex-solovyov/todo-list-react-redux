import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Todo, FilterStatus } from '../../types/todo';

interface TodosState {
  items: Todo[];
  filter: FilterStatus;
}

function loadFromLocalStorage(): Todo[] {
  try {
    const data = localStorage.getItem('todos');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

const initialState: TodosState = {
  items: loadFromLocalStorage(),
  filter: 'all',
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo(state, action: PayloadAction<string>) {
      state.items.push({
        id: crypto.randomUUID(),
        text: action.payload,
        completed: false,
        createdAt: Date.now(),
      });
    },
    toggleTodo(state, action: PayloadAction<string>) {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    deleteTodo(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    editTodo(state, action: PayloadAction<{ id: string; text: string }>) {
      const todo = state.items.find((t) => t.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },
    reorderTodos(state, action: PayloadAction<{ activeId: string; overId: string }>) {
      const { activeId, overId } = action.payload;
      const oldIndex = state.items.findIndex((t) => t.id === activeId);
      const newIndex = state.items.findIndex((t) => t.id === overId);
      if (oldIndex !== -1 && newIndex !== -1) {
        const [moved] = state.items.splice(oldIndex, 1);
        state.items.splice(newIndex, 0, moved);
      }
    },
    setFilter(state, action: PayloadAction<FilterStatus>) {
      state.filter = action.payload;
    },
  },
});

export const { addTodo, toggleTodo, deleteTodo, editTodo, reorderTodos, setFilter } =
  todosSlice.actions;

export default todosSlice.reducer;

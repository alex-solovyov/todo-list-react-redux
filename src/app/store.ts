import { configureStore } from '@reduxjs/toolkit';
import todosReducer from '../features/todos/todosSlice';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

store.subscribe(() => {
  const { items } = store.getState().todos;
  try {
    localStorage.setItem('todos', JSON.stringify(items));
  } catch {
    // localStorage may be full or unavailable
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

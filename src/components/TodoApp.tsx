import { AddTodoForm } from './AddTodoForm';
import { TodoFilters } from './TodoFilters';
import { TodoList } from './TodoList';
import styles from './TodoApp.module.css';

export function TodoApp() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Список задач</h1>
      <AddTodoForm />
      <TodoFilters />
      <TodoList />
    </div>
  );
}

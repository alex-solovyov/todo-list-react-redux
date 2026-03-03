import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setFilter } from '../features/todos/todosSlice';
import type { FilterStatus } from '../types/todo';
import styles from './TodoFilters.module.css';

const filters: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Выполненные' },
];

export function TodoFilters() {
  const currentFilter = useAppSelector((s) => s.todos.filter);
  const totalCount = useAppSelector((s) => s.todos.items.length);
  const completedCount = useAppSelector((s) => s.todos.items.filter((t) => t.completed).length);
  const dispatch = useAppDispatch();

  return (
    <div className={styles.wrapper}>
      <div className={styles.filters}>
        {filters.map((f) => (
          <button
            key={f.value}
            className={`${styles.filterBtn} ${currentFilter === f.value ? styles.active : ''}`}
            onClick={() => dispatch(setFilter(f.value))}
          >
            {f.label}
          </button>
        ))}
      </div>
      <span className={styles.counter}>
        {completedCount} / {totalCount} выполнено
      </span>
    </div>
  );
}

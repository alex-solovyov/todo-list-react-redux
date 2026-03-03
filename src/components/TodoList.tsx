import { DndContext, closestCenter, type DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { reorderTodos } from '../features/todos/todosSlice';
import { TodoItem } from './TodoItem';
import styles from './TodoList.module.css';

export function TodoList() {
  const filter = useAppSelector((s) => s.todos.filter);
  const items = useAppSelector((s) => {
    const all = s.todos.items;
    switch (filter) {
      case 'active':
        return all.filter((t) => !t.completed);
      case 'completed':
        return all.filter((t) => t.completed);
      default:
        return all;
    }
  });
  const dispatch = useAppDispatch();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      dispatch(reorderTodos({ activeId: String(active.id), overId: String(over.id) }));
    }
  };

  if (items.length === 0) {
    return <p className={styles.empty}>Нет задач</p>;
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <ul className={styles.list}>
          {items.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}

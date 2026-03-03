import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useAppDispatch } from '../app/hooks';
import { toggleTodo, deleteTodo, editTodo } from '../features/todos/todosSlice';
import type { Todo } from '../types/todo';
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: todo.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const commitEdit = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      dispatch(editTodo({ id: todo.id, text: trimmed }));
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      commitEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li ref={setNodeRef} style={style} className={styles.item} {...attributes}>
      <button className={styles.dragHandle} {...listeners} aria-label="Перетащить">
        ⠿
      </button>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch(toggleTodo(todo.id))}
        />
        <span className={styles.checkmark} />
      </label>

      {isEditing ? (
        <input
          ref={inputRef}
          className={styles.editInput}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span
          className={`${styles.text} ${todo.completed ? styles.completed : ''}`}
          onDoubleClick={() => {
            setIsEditing(true);
            setEditText(todo.text);
          }}
        >
          {todo.text}
        </span>
      )}

      <button
        className={styles.deleteBtn}
        onClick={() => dispatch(deleteTodo(todo.id))}
        aria-label="Удалить задачу"
      >
        ✕
      </button>
    </li>
  );
}

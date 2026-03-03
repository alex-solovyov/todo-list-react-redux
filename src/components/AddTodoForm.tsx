import { useState, type FormEvent } from 'react';
import { useAppDispatch } from '../app/hooks';
import { addTodo } from '../features/todos/todosSlice';
import styles from './AddTodoForm.module.css';

export function AddTodoForm() {
  const [text, setText] = useState('');
  const dispatch = useAppDispatch();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(addTodo(trimmed));
    setText('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Что нужно сделать?"
      />
      <button className={styles.button} type="submit" disabled={!text.trim()}>
        Добавить
      </button>
    </form>
  );
}

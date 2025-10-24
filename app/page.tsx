'use client';

import { useState, useEffect } from 'react';
import { Todo } from '@/types';
import styles from './page.module.css';

export default function Home() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodo, setNewTodo] = useState('');

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        const response = await fetch('/api/todos');
        const data = await response.json();
        setTodos(data);
    };

    const addTodo = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTodo.trim()) return;

        await fetch('/api/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTodo })
        });
        setNewTodo('');
        fetchTodos();
    };

    const toggleTodo = async (id: string, completed: boolean) => {
        await fetch(`/api/todos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed })
        });
        fetchTodos();
    };

    const deleteTodo = async (id: string) => {
        await fetch(`/api/todos/${id}`, { method: 'DELETE' });
        fetchTodos();
    };

    return (
        <main className={styles.container}>
            <h1>Todo List</h1>
            
            <form onSubmit={addTodo} className={styles.form}>
                <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="What needs to be done?"
                    required
                />
                <button type="submit">Add Task</button>
            </form>

            <ul className={styles.todoList}>
                {todos.length === 0 ? (
                    <div className={styles.emptyState}>No tasks yet. Add one above!</div>
                ) : (
                    todos.map(todo => (
                        <li key={todo.id} className={styles.todoItem}>
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={(e) => toggleTodo(todo.id, e.target.checked)}
                            />
                            <span className={todo.completed ? styles.completed : ''}>
                                {todo.title}
                            </span>
                            <button 
                                onClick={() => deleteTodo(todo.id)}
                                className={styles.deleteBtn}
                            >
                                Delete
                            </button>
                        </li>
                    ))
                )}
            </ul>
        </main>
    );
}
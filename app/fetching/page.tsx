"use client";

import { useEffect, useState } from "react";

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export default function Fetching() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTodos() {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=10",
        );
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data: Todo[] = await res.json();
        setTodos(data);
      } catch {
        setError("Could not load tasks. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    loadTodos();
  }, []);

  if (loading) return <p className="p-8">Loading...</p>;
  if (error) return <p className="p-8 text-red-600">{error}</p>;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Tasks from the API</h1>
      <p className="text-gray-600 mb-4">
        {completedCount} of {todos.length} completed
      </p>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="border p-2 mb-2 rounded">
            <span
              className={todo.completed ? "line-through text-gray-400" : ""}
            >
              {todo.title}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}

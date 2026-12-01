"use client";

import { useState } from "react";

type Task = {
  id: number;
  title: string;
  done: boolean;
};

export default function Forms() {
  const buttonColor =
    "ml-2 bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700";

  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Work", done: false },
    { id: 2, title: "Dance", done: false },
    { id: 3, title: "Play", done: false },
  ]);

  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  function addTask() {
    if (input.trim() === "") {
      setError("Please enter an Input!");
      return;
    }

    const nextId =
      tasks.length === 0 ? 1 : Math.max(...tasks.map((t) => t.id)) + 1;
    const newTask: Task = { id: nextId, title: input, done: false };
    setTasks([...tasks, newTask]);
    setInput("");
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  return (
    <main className="p-8">
      <h1>My tasks: </h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="border p-2 mb-2 rounded">
            {task.id}. {task.title}
            <button
              className="ml-4 text-red-600 cursor-pointer"
              onClick={() => deleteTask(task.id)}
            >
              X
            </button>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                className="ml-4 mr-2 cursor-pointer"
              />
              <span className={task.done ? "line-through text-gray-400" : ""}>
                {task.title}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTask();
        }}
      >
        <input
          value={input}
          className="border p-2 rounded"
          placeholder="Enter task name here"
          onChange={(e) => {
            setInput(e.target.value);
            setError("");
          }}
        ></input>
        <button className={buttonColor} type="submit">
          Submit
        </button>
        {error && <p className="text-red-600 mt-2">{error}</p>}
      </form>
    </main>
  );
}

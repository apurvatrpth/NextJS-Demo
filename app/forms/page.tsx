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
  const [filter, setFilter] = useState<"all" | "done" | "pending">("all");
  const [search, setSearch] = useState("");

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
  const visibleTasks = tasks
    .filter((task) => {
      if (filter === "done") return task.done;
      if (filter === "pending") return !task.done;
      return true;
    })
    .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="p-8">
      <h1>My tasks: </h1>
      {(["all", "done", "pending"] as const).map((f) => (
        <button
          key={f}
          className={`${buttonColor} ${filter === f ? "ring-2 ring-blue-300" : ""}`}
          onClick={() => setFilter(f)}
        >
          Filter {f}
        </button>
      ))}
      <input
        value={search}
        className="ml-2 border p-2 rounded"
        placeholder="Search for tasks"
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      ></input>
      {tasks.length === 0 ? (
        <p>No Tasks to show yet!</p>
      ) : visibleTasks.length === 0 ? (
        <p>No matching tasks!</p>
      ) : (
        <ul>
          {visibleTasks.map((task) => (
            <li key={task.id} className="mt-4 border p-2 mb-2 rounded">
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
      )}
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

// Quick rule: if you need to pass a value, wrap it in () =>.

// onClick={addTask}: no value needed, so pass the function directly.
// onClick={() => setFilter("all")}: a value is needed, so wrap it.

// Inside JSX tags (between <ul> and </ul>, for example), use { } to run JavaScript.
// Inside a ternary or other JavaScript code, you don't need extra { }. Write the next ternary directly.

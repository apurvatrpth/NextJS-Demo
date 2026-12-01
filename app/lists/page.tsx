"use client";

import { useState } from "react";

export default function Lists() {
  const buttonColor =
    "ml-2 bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700";
  const [tasks, setTasks] = useState([
    "Buy milk",
    "Finish lab",
    "Read a book",
    "Take dog out",
    "Code",
  ]);
  const [input, setInput] = useState("");

  return (
    <main className="p-8">
      <h1>My tasks</h1>
      <ul>
        {tasks.map((task, index) => (
          <li key={task} className="border p-2 mb-2 rounded">
            {index + 1} My task: {task}
            <button
              className="text-red-600 cursor-pointer"
              onClick={() => setTasks(tasks.filter((_, i) => i !== index))}
            >
              X
            </button>
          </li>
        ))}
      </ul>
      <h1>Total: {tasks.length}</h1>
      <h2>Add a task:</h2>
      <input
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
        }}
        placeholder="Enter new task here"
        className="border p-2 rounded"
      ></input>
      <button
        onClick={() => {
          if (input.trim() === "") return;

          setTasks([...tasks, input]);
          setInput("");
        }}
        className={buttonColor}
      >
        Submit
      </button>
    </main>
  );
}

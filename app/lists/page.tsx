"use client";

import { useState } from "react";

export default function Lists() {
  const [tasks, setTasks] = useState([
    "Buy milk",
    "Finish lab",
    "Read a book",
    "Take dog out",
    "Code",
  ]);

  return (
    <main className="p-8">
      <h1>My tasks</h1>
      <ul>
        {tasks.map((task, index) => (
          <li key={task} className="border p-2 mb-2 rounded">
            {index + 1} My task: {task}
          </li>
        ))}
      </ul>
    </main>
  );
}

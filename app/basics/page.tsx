"use client";
import { useState } from "react";

export default function Home() {
  const buttonColor =
    "ml-2 bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700";
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  function handleClick() {
    alert("Button clicked!");
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">My to do app</h1>
      <p className="text-gray-600 mb-4">this is my app</p>
      <button onClick={handleClick} className={buttonColor}>
        Click me
      </button>
      <button onClick={() => alert("Bye AP")} className={buttonColor}>
        Say bye
      </button>
      <button
        className={buttonColor}
        onClick={() => {
          setCount(count + 1);
          console.log("count: ", count);
        }}
      >
        Inc counter by one: {count}
      </button>
      <button
        className={buttonColor}
        onClick={() => {
          setCount(count - 1);
        }}
      >
        Dec counter by one: {count}
      </button>
      <button
        className={buttonColor}
        onClick={() => {
          setCount(0);
        }}
      >
        Reset Counter
      </button>
      <h1 className="">Typing practice</h1>
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value);
        }}
        placeholder="Type something"
        className="border p-2 rounded"
      />
      <p className="mt-4">You typed : {text}</p>
      <p className="mt-4">Character count: {text.length}</p>
      <button
        onClick={() => {
          setText("");
        }}
        className={buttonColor}
      >
        Clear text
      </button>
      <br />
      <p className="text-sm text-gray-500">Made by AP</p>
      <p className="text-sm text-gray-500">Enjoy using my app, Thanks!</p>
    </main>
  );
}

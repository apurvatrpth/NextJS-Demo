"use client";

export default function Home() {
  function handleClick() {
    alert("Button clicked!");
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">My to do app</h1>
      <p className="text-gray-600 mb-4">this is my app</p>
      <button
        onClick={handleClick}
        className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700"
      >
        Click me
      </button>
      <button
        onClick={() => alert("Bye AP")}
        className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700"
      >
        Say bye
      </button>
      <p className="text-sm text-gray-500">Made by AP</p>
      <p className="text-sm text-gray-500">Enjoy using my app, Thanks!</p>
    </main>
  );
}

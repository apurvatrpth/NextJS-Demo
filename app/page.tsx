import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Next.js learning</h1>
      <ul>
        <li>
          <Link href="/basics" className="text-blue-600 underline">
            basics
          </Link>
        </li>
        <li>
          <Link href="/lists" className="text-blue-600 underline">
            lists
          </Link>
        </li>
        <li>
          <Link href="/objects" className="text-blue-600 underline">
            objects
          </Link>
        </li>
        <li>
          <Link href="/forms" className="text-blue-600 underline">
            forms
          </Link>
        </li>
        <li>
          <Link href="/fetching" className="text-blue-600 underline">
            fetching
          </Link>
        </li>
      </ul>
    </main>
  );
}

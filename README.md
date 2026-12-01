# Next.js Learning Project

A practice project I built step by step to learn Next.js, React, and TypeScript, coming from a Java backend background. Each page covers one topic.

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The home page has links to every lesson.

## Pages

| Route | Topic | What it covers |
|---|---|---|
| `/` | Home | Menu with links to each lesson |
| `/basics` | Basics | Components, JSX, Tailwind styling, click handlers, `useState`, text inputs |
| `/lists` | Lists | Showing arrays with `.map`, keys, adding and deleting items |
| `/objects` | Objects | Tasks as typed objects, ids, add, delete, and toggle done with a checkbox |
| `/form` | Forms | Submitting with Enter, `preventDefault`, validation and error messages |
| `/filters` | Filters | Empty states, filter buttons, search, derived values |
| `/fetching` | Fetching | Loading data from a public API with `useEffect` and `fetch`, loading and error states |

## Key Concepts

- **`"use client"`** at the top of any page with state or event handlers
- **State** with `useState`, never modified directly
- **List updates** always create a new array:
  - Add: `[...tasks, newTask]`
  - Delete: `tasks.filter(...)`
  - Update: `tasks.map(...)` with `{ ...task, field: value }`
- **Controlled inputs** using `value` / `checked` with `onChange`
- **Derived values** calculated from state instead of stored separately
- **Fetching** with `useEffect`, always checking `res.ok`

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- React
- TypeScript
- Tailwind CSS

## API Used

The `/fetching` page uses [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free fake API for testing.
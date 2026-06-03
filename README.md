# Task Manager — Next.js + Supabase

A simple CRUD task manager built with [Next.js](https://nextjs.org) (App Router) and [Supabase](https://supabase.com) as the database. Each task has a **title** and a **description**, and you can create, read, update, and delete tasks.

All database work is done through **Server Actions** — functions in `app/task/helper.ts` marked with `'use server'` that run on the server, never in the browser.

## Tech Stack

- **Next.js 16** (App Router, Server Components, Server Actions)
- **React 19**
- **Supabase** (`@supabase/supabase-js`)
- **TypeScript**
- **Tailwind CSS**

## Setup

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and sign in.
2. Click **New Project**, give it a name, set a database password, and choose a region.
3. Wait for the project to finish provisioning.

### 2. Create the `tasks` table

In the Supabase dashboard, open the **SQL Editor** and run:

```sql
create table tasks (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  created_at timestamptz default now()
);
```

Or use the **Table Editor** UI to create a table named `tasks` with these columns:

| Column        | Type          | Notes                          |
| ------------- | ------------- | ------------------------------ |
| `id`          | `int8`        | Primary key, auto-generated    |
| `title`       | `text`        | Required                       |
| `description` | `text`        | Optional                       |
| `created_at`  | `timestamptz` | Default `now()`                |

> The app reads tasks ordered by `created_at`, so keep that column.

### 3. Configure environment variables

The Supabase **anon key** is read from an environment variable. Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

You can find the anon key in the Supabase dashboard under **Project Settings → API**.

> The Supabase project URL is currently set in `app/superbase-client.ts`. Update it there to point at your own project.

### 4. Install dependencies and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000/task](http://localhost:3000/task) to use the task manager.

## How it works

| File                          | Role                                                                 |
| ----------------------------- | ------------------------------------------------------------------- |
| `app/task/page.tsx`           | Server Component that lists tasks and renders the form              |
| `app/task/helper.ts`          | **Server Actions** (`'use server'`) — all run on the server         |
| `app/task/DeleteButton.tsx`   | Reusable button (`CustomButton`) that submits a form to an action   |
| `app/superbase-client.ts`     | Initializes the Supabase client                                     |

### Server-side helper functions

The functions in `app/task/helper.ts` run **on the server**, not in the browser:

- `createTask(formData)` — inserts a new task
- `getTasks()` — reads all tasks, ordered by creation time
- `updateTask(formData)` — updates an existing task
- `deleteTask(formData)` — removes a task
- `editTask(formData)` — redirects to `/task?edit=<id>` to put the form in edit mode

Each one is wired to a `<form action={...}>`, so it receives a `FormData` object. After a mutation it calls `revalidatePath("/task")` (or redirects) so the list refreshes.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the dev server         |
| `npm run build` | Build for production         |
| `npm run start` | Run the production build     |
| `npm run lint`  | Run ESLint                   |

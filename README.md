<div align="center">

# ⚡ LeetMeOut

### Solve problems. Get judged in seconds.

A full-stack coding practice platform: write a solution in the browser, and have it compiled, run and judged against every test case on a real remote judge.
Built with **Next.js 16**, **Clerk**, **Prisma** on **Neon Postgres**, and the **onlinecompiler.io** execution API. No Docker or local database is needed.

**[🚀 Live demo: leet-me-out-nu.vercel.app](https://leet-me-out-nu.vercel.app/)**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Neon](https://img.shields.io/badge/Neon-Postgres-00E599?style=for-the-badge&logo=postgresql&logoColor=black)](https://neon.com/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge)](https://clerk.com/)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Sign in with **Google** or **GitHub** through **Clerk**, with Admin and User roles |
| 🧩 **Problem Library** | Browse, search, and filter problems by difficulty and tag |
| 💻 **Code Editor** | In-browser **Monaco Editor** (the VS Code engine) with per-language starter code |
| ▶️ **Remote Judging** | Run and submit in **JavaScript, Python, Java, C++ and Go**. Each test case returns a verdict, runtime and memory |
| 🛡️ **Fair Results** | Expected outputs and reference solutions never leave the server, so a passing result reflects real output |
| 📊 **Submissions** | Full submission history per problem, including compile and runtime errors |
| 🏆 **Profiles** | Success rate, solved problems, submission history and playlists |
| 📁 **Playlists** | Group problems into your own practice lists |
| ✍️ **Problem Creation** | Admins write problems with examples, test cases, hints and an editorial. Every reference solution is judged before the problem is saved |
| 🌙 **Dark / Light Mode** | Theme toggle using `next-themes`, plus a public landing page and about page |

---

## 🖼️ Screenshots

**Homepage**
![Homepage](./screenshots/01-homepage.png)

**Problems: browse, filter and search**
![Problems Page](./screenshots/02-problems.png)

**Problem detail: code editor and test cases**
![Code Editor](./screenshots/03-code-editor.png)

**Profile: stats and submission history**
![User Profile](./screenshots/04-profile.png)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | Full-stack React framework (App Router, Server Actions) |
| [React 19](https://react.dev/) | UI library |
| [TypeScript 5](https://www.typescriptlang.org/) | End-to-end type safety |
| [Clerk](https://clerk.com/) | Authentication, social sign-in, user management |
| [Prisma ORM](https://www.prisma.io/) | Type-safe database access and migrations |
| [Neon](https://neon.com/) | Serverless Postgres |
| [onlinecompiler.io](https://onlinecompiler.io/) | Hosted code execution and test judging |
| [Monaco Editor](https://microsoft.github.io/monaco-editor/) | In-browser code editor |
| [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) | Styling and accessible UI components |
| [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) | Forms and schema validation |
| [Vitest](https://vitest.dev/) | Unit tests |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v20 or newer
- A [Neon](https://neon.com/) project (the free tier is enough)
- A [Clerk](https://clerk.com/) application
- An [onlinecompiler.io](https://onlinecompiler.io/) **REST** API key. The free plan includes 100,000 runs a month. Widget keys won't work.

### Installation

```bash
git clone https://github.com/Saikat-D023/leetcode.git
cd leetcode
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
# Database (Neon): pooled URL for the app, direct URL for migrations
DATABASE_URL=<neon-pooled-connection-string>
DATABASE_URL_UNPOOLED=<neon-direct-connection-string>

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=<your-clerk-publishable-key>
CLERK_SECRET_KEY=<your-clerk-secret-key>
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Code execution
ONLINECOMPILER_API_KEY=<your-onlinecompiler-api-key>
```

### Database Setup

```bash
# Link your Neon project and write its connection strings into .env
npx neon init

# Create the tables
npx prisma migrate deploy
```

### Sign-in Providers

In the Clerk dashboard, go to **Configure → SSO connections** and add **Google** and **GitHub**. In development, Clerk's shared credentials work with no extra setup. In production, each provider needs its own OAuth client ID and secret.

### Run

```bash
npm run dev          # http://localhost:3000
```

To create problems, sign in once, then set your user's `role` to `ADMIN` in `npx prisma studio`. A **Create Problem** button appears in the navbar. Use **Load Sample** on the form for a ready-made problem.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` / `npm run start` | Make a production build and serve it |
| `npm run lint` | Run ESLint, including the layering rules below |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm test` | Run the Vitest unit tests. The code-execution API is mocked, so no runs are used up |

---

## 🔄 How Judging Works

```
Browser (Monaco)  ──▶  executeCode (Server Action)  ──▶  onlinecompiler.io /run-tests
                         │ auth from session                  │ every test case
                         │ test cases loaded from DB          │ in one request
                         ▼                                    ▼
                    Neon Postgres  ◀──  Submission + TestCaseResults  ◀──  verdicts
```

1. The browser sends **only** the code, the language and the problem ID.
2. `executeCode` loads the problem's test cases from the database. Expected outputs never come from the client, so results can't be faked.
3. `lib/compiler.ts` sends all test cases in **one** request and gets back a verdict for each case: Accepted, Wrong Answer, Compilation Error, Runtime Error or Time Limit Exceeded. The request times out after 60 seconds, and a busy runner (HTTP 429) is reported to the user as "try again".
4. The submission and the result of each test case are saved. When every case passes, the problem is marked solved.

The admin **Create Problem** flow runs the same judge on each reference solution and refuses to save the problem if any test case fails.

> Java solutions must use `public class Main`.

---

## ⚡ Performance Notes

- The user ID is read from the Clerk session token with `auth()`, which needs no network call. Each `currentUser()` call costs a 600–900 ms round trip to Clerk's API, so it is used only once, when a new user first signs in.
- The database user is looked up **once per request** (`getDbUser`, memoised with React `cache()`) and shared by the layout and the page.
- Neon's free tier scales to zero, so the first request after an idle period takes about 1 second longer while the database wakes up.

---

## 📁 Project Structure

```
├── app/
│   ├── (auth)/                  # Clerk sign-in / sign-up
│   ├── (root)/                  # Signed-in pages sharing one layout (navbar, footer)
│   │   ├── problems/            # Problem list
│   │   ├── problem/[id]/        # Editor + judging
│   │   ├── profile/             # Stats, submissions, playlists
│   │   └── create-problem/      # Admin problem form
│   ├── about/                   # Public about page
│   ├── api/                     # create-problem and playlist route handlers
│   ├── page.tsx                 # Public landing page
│   └── layout.tsx               # Clerk + theme providers
├── lib/
│   ├── compiler.ts              # onlinecompiler.io client (the only code-execution code)
│   ├── auth.ts                  # sessionUser() / getDbUser()
│   └── db.ts                    # Prisma client
├── modules/<feature>/
│   ├── actions/                 # Server Actions: auth checks, validation, DB access
│   └── components/              # Feature UI
├── components/ui/               # shadcn/ui components
├── prisma/                      # Schema and migrations
├── proxy.ts                     # Clerk middleware (public: /, /about, /sign-in, /sign-up)
└── screenshots/
```

**Layering, enforced by ESLint:** UI components can't import Prisma, the database client or the code-execution client. They go through Server Actions. Only code in `lib/` talks to external services.

---

## 🗃️ Database Schema

| Model | Description |
|---|---|
| `User` | Synced from Clerk on first sign-in; role is `ADMIN` or `USER` |
| `Problem` | Title, description, difficulty, tags; examples, test cases, starter code and reference solutions stored as JSON |
| `Submission` | One judged run: language, overall status, per-case output, runtime and memory |
| `TestCaseResult` | Verdict and output for each test case of a submission |
| `ProblemSolved` | Which problems each user has solved |
| `Playlist` / `ProblemInPlaylist` | User-created problem lists |

---

## 🚢 Deploying

The live demo runs on **Vercel** at [leet-me-out-nu.vercel.app](https://leet-me-out-nu.vercel.app/). All three backing services are hosted, so the app deploys anywhere that runs Next.js.

To deploy your own copy on Vercel:

1. Import the repo with the **Next.js** preset. `postinstall` runs `prisma generate`, so the build always uses a fresh Prisma client even when Vercel restores `node_modules` from its cache.
2. Add the environment variables above. You can paste your whole `.env` into the first key field. Skip Vercel's optional Prisma Postgres and Clerk integrations: they create a new database and a new Clerk app instead of using yours.
3. Run `npx prisma migrate deploy` against the production database.
4. Clerk test keys work on a `*.vercel.app` domain but show a development banner. To use live keys, create a production instance in Clerk, connect a custom domain, and add your own Google and GitHub OAuth credentials.

---

<div align="center">

Built with ❤️ using Next.js, Prisma, Neon, Clerk and onlinecompiler.io

</div>

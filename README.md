# AI Study Companion — Client

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/State-Zustand-orange)

The **frontend client** for AI Study Companion — a web app that lets a student upload PDF study material and get AI‑generated summaries, quizzes, and a document‑aware chat assistant. Built with Next.js (App Router), React 19, and TypeScript.

> **Note:** This repository contains the Next.js client only (`package.json` name: `client`). It talks to a separate backend API — implementing the endpoints listed below — that is **not** included in this repo. Without that backend running, upload, summarize, quiz, and chat features will not work.

## Features

Based on the routes and components implemented in `src/`:

- **Authentication** — dedicated login/register pages, with the session persisted client‑side via a Zustand store.
- **PDF upload** — drag‑and‑drop or file‑picker upload of study documents, with progress feedback.
- **Document library ("My Docs")** — lists uploaded documents with page count, file size, and upload date.
- **AI summaries** — generates a structured summary for a selected document.
- **AI quizzes** — generates multiple‑choice quiz questions (with explanations) from a document, played through an interactive quiz component.
- **AI chat** — ask questions about a specific document and get answers back from the backend.
- **Study planner** — dedicated planner page under the dashboard.
- **Achievements** — gamification/progress page under the dashboard.
- **Settings** — account/app settings page.
- **Responsive, animated UI** — built with Tailwind CSS 4, Radix UI primitives, and Framer Motion, with toast notifications via Sonner.

## Tech Stack

| Category | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | TypeScript 5 |
| UI Library | React 19 |
| Styling | Tailwind CSS 4 |
| Component primitives | Radix UI (Dialog, Tabs, Progress, Toast, Slot) |
| Animation | Framer Motion |
| State management | Zustand (with `persist` middleware for auth) |
| HTTP client | Axios |
| Icons | Lucide React |
| Notifications | Sonner |
| Linting | ESLint 9 + `eslint-config-next` |

## Project Structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/            # Login page
│   │   └── register/         # Registration page
│   ├── dashboard/
│   │   ├── achievements/     # Achievements page
│   │   ├── my-docs/          # Document library
│   │   ├── planner/          # Study planner
│   │   ├── quiz/[id]/        # Quiz for a specific document
│   │   ├── settings/         # Settings page
│   │   ├── study/[id]/       # Study/chat view for a specific document
│   │   ├── layout.tsx
│   │   └── page.tsx          # Dashboard home (stats, upload, recent docs)
│   ├── layout.tsx
│   └── page.tsx              # Marketing/landing page
├── components/
│   ├── features/              # chat-window, pdf-uploader, quiz-player, summary-card
│   ├── providers/              # preloader-provider
│   ├── shared/                  # navbar, sidebar, footer
│   └── ui/                        # button, card, badge, input, tabs, progress, skeleton, toaster, preloader
├── hooks/                      # use-chat, use-upload
├── lib/                         # api.ts (Axios client), utils.ts
├── store/                      # use-auth-store, use-study-store (Zustand)
└── types/                       # shared TypeScript types
```

## Backend API Contract

The client is built against a backend exposing the following endpoints (base URL from `NEXT_PUBLIC_API_URL`, default `http://localhost:8000`), read from `src/lib/api.ts`:

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/health` | Backend health check |
| `POST` | `/api/v1/documents/upload` | Upload a PDF (`multipart/form-data`) |
| `GET` | `/api/v1/documents/` | List uploaded documents |
| `GET` | `/api/v1/documents/:id` | Get a single document |
| `POST` | `/api/v1/ai/summarize/:id` | Generate an AI summary for a document |
| `POST` | `/api/v1/ai/quiz/:id` | Generate an AI quiz (`{ num_questions }` in body) |
| `POST` | `/api/v1/ai/chat/:id` | Ask a question about a document (`{ question }` in body) |

Requests are sent with an `Authorization: Bearer <token>` header, using a token read from `localStorage`. A `401` response clears the token and redirects the user to `/login`.

## Getting Started

### Prerequisites

- Node.js (LTS recommended) and npm
- A running backend implementing the API contract above (for full functionality)

### Installation

```bash
git clone https://github.com/Hussnain-Butt/Ai-Study-Companion.git
cd Ai-Study-Companion
npm install
```

### Configure environment variables

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other scripts

```bash
npm run build   # Production build
npm run start   # Start the production build
npm run lint     # Run ESLint
```

## License

No license has been specified for this repository yet.

## Contributing

Issues and pull requests are welcome.

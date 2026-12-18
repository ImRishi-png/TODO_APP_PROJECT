# TaskFlow — To-Do App

A clean, modern, and responsive To-Do web application built with **React**, **Vite**, and **Tailwind CSS**.

## Features

- **Full Task CRUD:** Add, edit inline (title, priority, due date), and delete tasks.
- **Completion Tracking:** Toggle tasks between active and completed states with strikethrough styling.
- **Status Filtering:** Filter tasks by **All**, **Active**, and **Completed** with live item counts.
- **Bulk Cleanup:** One-click **Clear Completed** button to remove finished tasks.
- **Priority Levels:** Assign **Low**, **Medium**, or **High** priority with color-coded badges.
- **Optional Due Dates:** Attach due dates to tasks with automatic overdue highlighting.
- **Persistent Storage:** Automatically saves tasks and theme preference in `localStorage` across page reloads.
- **Dark / Light Mode:** Accessible theme switcher respecting system preferences.
- **Responsive Design & Empty States:** Mobile-friendly layout with contextual empty state messages and an active task counter.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [Vitest](https://vitest.dev/) & [React Testing Library](https://testing-library.com/)

## Project Structure

```text
src/
├── components/
│   ├── EmptyState.jsx    # Contextual empty-list UI
│   ├── FilterBar.jsx     # Active counter, status filters, and clear-completed control
│   ├── Header.jsx        # App title and dark/light mode toggle
│   ├── TaskForm.jsx      # New task creation form with priority and due date
│   └── TaskItem.jsx      # Task row with toggle, badges, inline editor, and delete
├── constants/
│   └── tasks.js          # Priorities, filters, and localStorage keys
├── hooks/
│   ├── useLocalStorage.js # Safe localStorage persistence hook
│   └── useTheme.js       # Dark/light theme state and HTML class sync
├── utils/
│   └── dateUtils.js      # Local date formatting and overdue checks
├── App.jsx               # Main application state and layout
├── index.css             # Tailwind CSS v4 entry and dark variant config
└── main.jsx              # React root mount
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/ImRishi-png/TODO_APP_PROJECT.git
   cd TODO_APP_PROJECT
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (typically `http://localhost:5173`).

### Build & Test

- **Run unit & integration tests:**
  ```bash
  npm test
  ```
- **Create a production build:**
  ```bash
  npm run build
  ```
- **Preview the production build:**
  ```bash
  npm run preview
  ```

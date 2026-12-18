import { CheckSquare, Moon, Sun } from 'lucide-react';

/**
 * Top application header with branding and Dark/Light theme toggle.
 */
export function Header({ isDark, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-500/30 dark:bg-indigo-500">
          <CheckSquare className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            TaskFlow
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Organize your day with clarity
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={isDark}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:focus:ring-offset-slate-950"
      >
        {isDark ? (
          <>
            <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span className="hidden sm:inline">Light</span>
          </>
        ) : (
          <>
            <Moon className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            <span className="hidden sm:inline">Dark</span>
          </>
        )}
      </button>
    </header>
  );
}

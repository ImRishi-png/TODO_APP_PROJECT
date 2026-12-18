import { Trash2 } from 'lucide-react';
import { FILTERS } from '../constants/tasks';

/**
 * Displays remaining active task count, status filter buttons, and clear-completed action.
 */
export function FilterBar({
  activeFilter,
  onFilterChange,
  counts,
  onClearCompleted,
}) {
  const remainingText =
    counts.active === 1 ? '1 active task remaining' : `${counts.active} active tasks remaining`;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="text-xs font-medium text-slate-600 dark:text-slate-400" data-testid="active-counter">
        {remainingText}
      </p>

      <div
        className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
        role="tablist"
        aria-label="Filter tasks by status"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          const count = counts[filter.id];
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(filter.id)}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:flex-initial ${
                isActive
                  ? 'bg-white text-indigo-600 shadow-xs dark:bg-slate-700 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300'
                    : 'bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onClearCompleted}
        disabled={counts.completed === 0}
        className="inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent dark:text-rose-400 dark:hover:bg-rose-500/10"
      >
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Clear Completed</span>
      </button>
    </div>
  );
}

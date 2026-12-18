import { ClipboardList, CheckCircle2, Sparkles } from 'lucide-react';

/**
 * Empty state shown when there are no tasks at all or no tasks match the active filter.
 */
export function EmptyState({ totalTasks, activeFilter }) {
  if (totalTasks === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          <ClipboardList className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-slate-800 dark:text-slate-100">
          No tasks yet
        </h2>
        <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
          Add your first task above with a priority level and optional due date to get started.
        </p>
      </div>
    );
  }

  const isCompletedView = activeFilter === 'completed';

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
        {isCompletedView ? (
          <Sparkles className="h-6 w-6" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        )}
      </div>
      <h2 className="mt-4 text-base font-semibold text-slate-800 dark:text-slate-100">
        {isCompletedView ? 'No completed tasks yet' : 'All active tasks completed!'}
      </h2>
      <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
        {isCompletedView
          ? 'Finish an active task and it will appear here.'
          : 'Great job! Switch to All or Completed to review finished items.'}
      </p>
    </div>
  );
}

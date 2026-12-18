/**
 * Shared task constants, priority definitions, filter options, and storage keys.
 */

export const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks_v1',
  THEME: 'taskflow_theme_v1',
};

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

export const PRIORITIES = {
  low: {
    id: 'low',
    label: 'Low',
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/30',
    dotClass: 'bg-emerald-500',
  },
  medium: {
    id: 'medium',
    label: 'Medium',
    badgeClass:
      'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/30',
    dotClass: 'bg-amber-500',
  },
  high: {
    id: 'high',
    label: 'High',
    badgeClass:
      'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/30',
    dotClass: 'bg-rose-500',
  },
};

export const PRIORITY_OPTIONS = [PRIORITIES.low, PRIORITIES.medium, PRIORITIES.high];

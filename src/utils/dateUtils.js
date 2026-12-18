/**
 * Date formatting and overdue helpers for YYYY-MM-DD task due dates.
 * Parses date components in local time to prevent UTC timezone day-shift bugs.
 */

function parseLocalDate(dateString) {
  if (!dateString) return null;
  const parts = dateString.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  return new Date(year, month - 1, day);
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/**
 * Formats a YYYY-MM-DD date string into a human-friendly label.
 */
export function formatDueDate(dateString) {
  const date = parseLocalDate(dateString);
  if (!date) return '';

  const today = startOfToday();
  const diffDays = Math.round((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  });
}

/**
 * Returns true if the task has a due date strictly before today and is not completed.
 */
export function isOverdue(dateString, completed) {
  if (!dateString || completed) return false;
  const date = parseLocalDate(dateString);
  if (!date) return false;
  return date.getTime() < startOfToday().getTime();
}

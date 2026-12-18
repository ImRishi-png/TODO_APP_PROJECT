import { useState } from 'react';
import { Calendar, Check, Pencil, Trash2, X } from 'lucide-react';
import { PRIORITIES, PRIORITY_OPTIONS } from '../constants/tasks';
import { formatDueDate, isOverdue } from '../utils/dateUtils';

/**
 * Individual task card with completion toggle, priority badge, optional due date,
 * inline editing, and deletion.
 */
export function TaskItem({ task, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);
  const [draftDueDate, setDraftDueDate] = useState(task.dueDate || '');
  const [editError, setEditError] = useState('');

  const priorityConfig = PRIORITIES[task.priority] || PRIORITIES.medium;
  const overdue = isOverdue(task.dueDate, task.completed);

  const startEditing = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setDraftDueDate(task.dueDate || '');
    setEditError('');
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditError('');
    setIsEditing(false);
  };

  const handleSave = (event) => {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setEditError('Task title cannot be empty.');
      return;
    }

    onUpdate(task.id, {
      title: trimmed,
      priority: draftPriority,
      dueDate: draftDueDate || null,
    });
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      cancelEditing();
    }
  };

  if (isEditing) {
    return (
      <li className="rounded-2xl border border-indigo-300 bg-white p-4 shadow-sm dark:border-indigo-500/50 dark:bg-slate-900">
        <form onSubmit={handleSave} onKeyDown={handleKeyDown} className="space-y-3" noValidate>
          <div>
            <label htmlFor={`edit-title-${task.id}`} className="sr-only">
              Edit task title
            </label>
            <input
              id={`edit-title-${task.id}`}
              type="text"
              value={draftTitle}
              onChange={(e) => {
                setDraftTitle(e.target.value);
                if (editError) setEditError('');
              }}
              autoFocus
              maxLength={160}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
            />
            {editError && (
              <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {editError}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor={`edit-priority-${task.id}`} className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Priority
              </label>
              <select
                id={`edit-priority-${task.id}`}
                value={draftPriority}
                onChange={(e) => setDraftPriority(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {PRIORITY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <label htmlFor={`edit-date-${task.id}`} className="ml-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                Due
              </label>
              <input
                id={`edit-date-${task.id}`}
                type="date"
                value={draftDueDate}
                onChange={(e) => setDraftDueDate(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:scheme-dark"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cancelEditing}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Save
              </button>
            </div>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? `Mark "${task.title}" as active` : `Mark "${task.title}" as completed`}
          aria-pressed={task.completed}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${
            task.completed
              ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
              : 'border-slate-300 bg-white hover:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:hover:border-indigo-400'
          }`}
        >
          {task.completed && <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />}
        </button>

        <div className="min-w-0 flex-1">
          <p
            className={`break-words text-sm font-medium transition sm:text-[15px] ${
              task.completed
                ? 'text-slate-400 line-through dark:text-slate-500'
                : 'text-slate-800 dark:text-slate-100'
            }`}
          >
            {task.title}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${priorityConfig.badgeClass}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${priorityConfig.dotClass}`} aria-hidden="true" />
              {priorityConfig.label}
            </span>

            {task.dueDate && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  overdue
                    ? 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-400/30'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Calendar className="h-3 w-3" aria-hidden="true" />
                {overdue ? `Overdue · ${formatDueDate(task.dueDate)}` : formatDueDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={startEditing}
          aria-label={`Edit "${task.title}"`}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.title}"`}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

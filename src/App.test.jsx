import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from './App';
import { STORAGE_KEYS } from './constants/tasks';

describe('TaskFlow To-Do App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows empty state initially and displays active counter at 0', () => {
    render(<App />);
    expect(screen.getByText('No tasks yet')).toBeInTheDocument();
    expect(screen.getByTestId('active-counter')).toHaveTextContent('0 active tasks remaining');
  });

  it('adds a task with priority and optional due date, and persists to localStorage', () => {
    render(<App />);

    fireEvent.change(screen.getByPlaceholderText('What needs to be done?'), {
      target: { value: 'Ship release v1' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'High' }));
    fireEvent.change(screen.getByLabelText(/due/i), {
      target: { value: '2026-12-25' },
    });
    fireEvent.click(screen.getByRole('button', { name: /add task/i }));

    const taskList = screen.getByRole('region', { name: 'Task list' });
    expect(within(taskList).getByText('Ship release v1')).toBeInTheDocument();
    expect(within(taskList).getByText('High')).toBeInTheDocument();
    expect(screen.getByTestId('active-counter')).toHaveTextContent('1 active task remaining');

    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.TASKS));
    expect(stored).toHaveLength(1);
    expect(stored[0]).toMatchObject({
      title: 'Ship release v1',
      priority: 'high',
      dueDate: '2026-12-25',
      completed: false,
    });
  });

  it('edits, toggles completion with strikethrough, and deletes a task', () => {
    render(<App />);

    fireEvent.change(screen.getByPlaceholderText('What needs to be done?'), {
      target: { value: 'Draft proposal' },
    });
    fireEvent.click(screen.getByRole('button', { name: /add task/i }));

    // Edit task
    fireEvent.click(screen.getByRole('button', { name: 'Edit "Draft proposal"' }));
    const editInput = screen.getByLabelText('Edit task title');
    fireEvent.change(editInput, { target: { value: 'Finalize proposal' } });
    fireEvent.change(screen.getByLabelText('Priority'), { target: { value: 'low' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    const taskList = screen.getByRole('region', { name: 'Task list' });
    expect(within(taskList).getByText('Finalize proposal')).toBeInTheDocument();
    expect(within(taskList).getByText('Low')).toBeInTheDocument();

    // Toggle completed
    fireEvent.click(screen.getByRole('button', { name: 'Mark "Finalize proposal" as completed' }));
    expect(screen.getByText('Finalize proposal')).toHaveClass('line-through');
    expect(screen.getByTestId('active-counter')).toHaveTextContent('0 active tasks remaining');

    // Delete task
    fireEvent.click(screen.getByRole('button', { name: 'Delete "Finalize proposal"' }));
    expect(screen.queryByText('Finalize proposal')).not.toBeInTheDocument();
    expect(screen.getByText('No tasks yet')).toBeInTheDocument();
  });

  it('filters tasks by All, Active, and Completed and clears completed tasks', () => {
    render(<App />);

    const input = screen.getByPlaceholderText('What needs to be done?');
    const addBtn = screen.getByRole('button', { name: /add task/i });

    fireEvent.change(input, { target: { value: 'Task One' } });
    fireEvent.click(addBtn);
    fireEvent.change(input, { target: { value: 'Task Two' } });
    fireEvent.click(addBtn);

    fireEvent.click(screen.getByRole('button', { name: 'Mark "Task One" as completed' }));

    const tablist = screen.getByRole('tablist', { name: 'Filter tasks by status' });
    fireEvent.click(within(tablist).getByRole('tab', { name: /active/i }));
    expect(screen.getByText('Task Two')).toBeInTheDocument();
    expect(screen.queryByText('Task One')).not.toBeInTheDocument();

    fireEvent.click(within(tablist).getByRole('tab', { name: /completed/i }));
    expect(screen.getByText('Task One')).toBeInTheDocument();
    expect(screen.queryByText('Task Two')).not.toBeInTheDocument();

    fireEvent.click(within(tablist).getByRole('tab', { name: /all/i }));
    fireEvent.click(screen.getByRole('button', { name: /clear completed/i }));
    expect(screen.queryByText('Task One')).not.toBeInTheDocument();
    expect(screen.getByText('Task Two')).toBeInTheDocument();
  });

  it('toggles dark/light theme and persists preference to localStorage', () => {
    render(<App />);

    const toggleBtn = screen.getByRole('button', { name: /switch to dark mode/i });
    fireEvent.click(toggleBtn);

    expect(document.documentElement).toHaveClass('dark');
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.THEME))).toBe('dark');

    fireEvent.click(screen.getByRole('button', { name: /switch to light mode/i }));
    expect(document.documentElement).not.toHaveClass('dark');
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.THEME))).toBe('light');
  });

  it('restores tasks from localStorage on initial load', () => {
    window.localStorage.setItem(
      STORAGE_KEYS.TASKS,
      JSON.stringify([
        {
          id: '1',
          title: 'Persisted Task',
          priority: 'medium',
          dueDate: null,
          completed: false,
          createdAt: '2026-12-18T00:00:00.000Z',
        },
      ])
    );

    render(<App />);
    expect(screen.getByText('Persisted Task')).toBeInTheDocument();
    expect(screen.getByTestId('active-counter')).toHaveTextContent('1 active task remaining');
  });
});

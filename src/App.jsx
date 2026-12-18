import { useMemo, useState } from 'react';
import { STORAGE_KEYS } from './constants/tasks';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { TaskForm } from './components/TaskForm';
import { FilterBar } from './components/FilterBar';
import { TaskItem } from './components/TaskItem';
import { EmptyState } from './components/EmptyState';

/**
 * Generates a collision-resistant ID for newly created tasks.
 */
function createTaskId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function App() {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEYS.TASKS, []);
  const [activeFilter, setActiveFilter] = useState('all');
  const { isDark, toggleTheme } = useTheme();

  const handleAddTask = ({ title, priority, dueDate }) => {
    const newTask = {
      id: createTaskId(),
      title,
      priority,
      dueDate,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  };

  const handleUpdateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const counts = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length;
    return {
      all: tasks.length,
      active: tasks.length - completed,
      completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (activeFilter === 'active') return tasks.filter((t) => !t.completed);
    if (activeFilter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, activeFilter]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 py-8 sm:px-6 sm:py-12">
        <Header isDark={isDark} onToggleTheme={toggleTheme} />

        <TaskForm onAddTask={handleAddTask} />

        <FilterBar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          counts={counts}
          onClearCompleted={handleClearCompleted}
        />

        <section aria-label="Task list">
          {filteredTasks.length === 0 ? (
            <EmptyState totalTasks={tasks.length} activeFilter={activeFilter} />
          ) : (
            <ul className="flex flex-col gap-2.5">
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                  onUpdate={handleUpdateTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

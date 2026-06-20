import { useEffect, useState } from 'react';
import { tasksApi } from './api/tasks';
import { TaskItem } from './components/TaskItem';
import type { Task, Priority } from './types';

export function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    tasksApi.list().then(setTasks).catch((e) => setError(e.message));
  }, []);

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const created = await tasksApi.create({ title, description: '', priority });
    setTasks((prev) => [created, ...prev]);
    setTitle('');
  }

  async function toggle(task: Task) {
    const updated = await tasksApi.update(task._id, { completed: !task.completed });
    setTasks((prev) => prev.map((t) => (t._id === task._id ? updated : t)));
  }

  async function remove(id: string) {
    await tasksApi.remove(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  }

  return (
    <main style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'system-ui' }}>
      <h1>Task Manager</h1>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      <form onSubmit={addTask} style={{ display: 'flex', gap: 8 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          style={{ flex: 1 }}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <TaskItem key={task._id} task={task} onToggle={toggle} onDelete={remove} />
        ))}
      </ul>
    </main>
  );
}

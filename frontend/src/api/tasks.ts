import type { Task, NewTask } from '../types';

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api';

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

export const tasksApi = {
  list: () => fetch(`${BASE_URL}/tasks`).then(handle<Task[]>),

  create: (task: NewTask) =>
    fetch(`${BASE_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    }).then(handle<Task>),

  update: (id: string, patch: Partial<Task>) =>
    fetch(`${BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    }).then(handle<Task>),

  remove: (id: string) =>
    fetch(`${BASE_URL}/tasks/${id}`, { method: 'DELETE' }).then(handle<void>),
};

import type { Task } from '../types';

interface Props {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li className={`task task--${task.priority}`}>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
        />
        <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
          {task.title}
        </span>
      </label>
      <span className="task__priority">{task.priority}</span>
      <button onClick={() => onDelete(task._id)} aria-label="Delete task">
        ✕
      </button>
    </li>
  );
}

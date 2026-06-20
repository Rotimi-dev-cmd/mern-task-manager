import { Router, Request, Response } from 'express';
import { Task } from '../models/Task';

const router = Router();

// GET /api/tasks — list, optionally filtered by ?completed=true
router.get('/', async (req: Request, res: Response) => {
  const filter: Record<string, unknown> = {};
  if (req.query.completed !== undefined) {
    filter.completed = req.query.completed === 'true';
  }
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json(tasks);
});

// GET /api/tasks/:id
router.get('/:id', async (req: Request, res: Response) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

// POST /api/tasks
router.post('/', async (req: Request, res: Response) => {
  const { title, description, priority } = req.body;
  if (!title) return res.status(400).json({ message: 'Title is required' });
  const task = await Task.create({ title, description, priority });
  res.status(201).json(task);
});

// PUT /api/tasks/:id
router.put('/:id', async (req: Request, res: Response) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req: Request, res: Response) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.status(204).send();
});

export default router;

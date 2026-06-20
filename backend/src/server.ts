import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import taskRoutes from './routes/tasks';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/tasks', taskRoutes);

async function start() {
  await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/task_manager');
  app.listen(PORT, () => console.log(`✓ API listening on http://localhost:${PORT}`));
}

start();

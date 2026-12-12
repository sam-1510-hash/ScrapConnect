import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import scrapLotRoutes from './routes/scrapLotRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import { startReminderJob } from './utils/reminderJob.js'; // ✅ Import Job

dotenv.config();
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ Start the Cron Job
startReminderJob();

app.get('/', (req, res) => {
  res.json({ status: 'OK', message: '🚀 ScrapConnect API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/scrap-lots', scrapLotRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📁 Static uploads served from: ${path.join(__dirname, 'uploads')}`);
});
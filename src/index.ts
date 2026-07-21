import express from 'express';
import mediaRoutes from './routes/media.js';
import './queue/worker.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Mount router under /api/media
app.use('/api/media', mediaRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
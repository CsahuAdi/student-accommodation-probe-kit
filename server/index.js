import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getResponsesCollection } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json({ limit: '2mb' }));

app.get('/api/health', async (_req, res) => {
  try {
    const col = await getResponsesCollection();
    res.json({ ok: true, database: col ? 'mongodb' : 'unconfigured' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/responses', async (_req, res) => {
  try {
    const col = await getResponsesCollection();
    if (!col) {
      return res.status(503).json({ error: 'MONGODB_URI is not configured' });
    }
    const docs = await col.find({}, { projection: { _id: 0 } }).sort({ completedAt: -1 }).toArray();
    return res.json({ responses: docs });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post('/api/responses', async (req, res) => {
  try {
    const col = await getResponsesCollection();
    if (!col) {
      return res.status(503).json({ error: 'MONGODB_URI is not configured' });
    }
    const payload = req.body;
    if (!payload || !payload.participantId) {
      return res.status(400).json({ error: 'Invalid probe payload' });
    }
    await col.updateOne(
      { participantId: payload.participantId },
      { $set: { ...payload, savedAt: new Date().toISOString() } },
      { upsert: true }
    );
    return res.status(201).json({ ok: true, participantId: payload.participantId });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.delete('/api/responses/:participantId', async (req, res) => {
  try {
    const col = await getResponsesCollection();
    if (!col) {
      return res.status(503).json({ error: 'MONGODB_URI is not configured' });
    }
    await col.deleteOne({ participantId: req.params.participantId });
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Serve built Vite assets in production
const distDir = path.resolve(__dirname, '../dist');
app.use(express.static(distDir));
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Probe API server listening on http://localhost:${PORT}`);
});

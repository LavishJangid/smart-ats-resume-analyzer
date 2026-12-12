import { Router } from 'express';
import { getDb } from '../db/database.js';

const router = Router();

router.get('/', (_req, res) => {
  let dbStatus = 'disconnected';
  try {
    const row = getDb().prepare('SELECT 1 AS ok').get();
    if (row?.ok === 1) dbStatus = 'connected';
  } catch {
    dbStatus = 'error';
  }

  res.json({
    status: 'ok',
    service: 'smart-ats-server',
    database: dbStatus,
    timestamp: new Date().toISOString(),
    uptime: Math.round(process.uptime()),
  });
});

export default router;

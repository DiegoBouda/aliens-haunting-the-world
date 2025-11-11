import express from 'express';
const router = express.Router();
import { db } from '../db/db.js';

/**
 * GET /api/timeline
 * Returns timeline data showing UFO and haunted event counts over time.
 * @route GET /api/timeline
 * @queryParam {string} [type] - Optional data type to filter.
 * @queryParam {string} [startDate] - Optional start date for filtering.
 * @queryParam {string} [endDate] - Optional end date for filtering.
 * @returns {Array<Object>} 200 - Array of timeline statistics by date.
 */
router.get('/', (req, res) => {
  const { type, startDate, endDate } = req.query;
  console.log('Received query params:', { type, startDate, endDate });

  const sampleTimeline = [
    { date: '2000-01', ufo: 5, haunted: 2 },
    { date: '2001-01', ufo: 8, haunted: 4 },
    { date: '2002-01', ufo: 10, haunted: 5 },
  ];

  res.json(sampleTimeline);
});

router.get('/timeRange', async (req, res) => {
  try {
    await db.setCollection(process.env.UFO_COLLECTION);
    const [min] = await db.collection.find().sort({ datetime: 1 }).limit(1).toArray();
    const [max] = await db.collection.find().sort({ datetime: -1 }).limit(1).toArray();
    res.json({ start: min.datetime, end: max.datetime });
  } catch {
    res.status(500).json({ error: 'Error fetching timeline range' });
  }
});


export default router;
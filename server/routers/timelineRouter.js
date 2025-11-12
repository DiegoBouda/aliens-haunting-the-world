import express from 'express';
const router = express.Router();
import { db } from '../db/db.js';

/**
 * @swagger
 * tags:
 *   name: Timeline
 *   description: Timeline data showing UFO and haunted events over time
 */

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

/**
 * @swagger
 * /api/timeline/timeRange:
 *   get:
 *     summary: Get the date range (start and end) of the timeline data
 *     tags: [Timeline]
 *     responses:
 *       200:
 *         description: Start and end dates for the timeline data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 start:
 *                   type: string
 *                   format: date
 *                   example: "1995-01-01T00:00:00Z"
 *                 end:
 *                   type: string
 *                   format: date
 *                   example: "2023-12-31T23:59:59Z"
 *       500:
 *         description: Server error fetching timeline range
 */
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
import express from 'express';
import { db } from '../db/db.js';
const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Locations
 *   description: Endpoints for fetching UFO and haunted location data
 */

/**
 * GET /api/locations
 * Returns sample location data for debugging or placeholder client use.
 * @route GET /api/locations
 * @returns {Array<Object>} 200 - Sample locations with coordinates.
 */
router.get('/', (req, res) => {
  const { type, state, startDate, endDate } = req.query;
  // eslint-disable-next-line no-console
  console.log('Received query params:', { type, state, startDate, endDate });

  const sampleLocations = [
    {
      name: 'Roswell UFO Crash Site',
      type: 'ufo',
      state: 'New Mexico',
      coordinates: { lat: 33.3943, lng: -104.5230 },
      date: '1947-07-08',
      description: 'Famous site of alleged UFO crash.'
    },
    {
      name: 'Winchester Mystery House',
      type: 'haunted',
      state: 'California',
      coordinates: { lat: 37.3184, lng: -121.9500 },
      date: '1906-09-10',
      description: 'Reportedly haunted mansion with endless rooms.'
    }
  ];

  res.json(sampleLocations);
});

/**
 * @swagger
 * /api/locations/ufo:
 *   get:
 *     summary: Get all UFO sighting coordinates
 *     description: Fetches all UFO location data from the database.
 *     tags: [Locations]
 *     responses:
 *       200:
 *         description: A list of UFO locations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   coordinates:
 *                     type: object
 *                     properties:
 *                       lat:
 *                         type: number
 *                       lng:
 *                         type: number
 *                   description:
 *                     type: string
 *       500:
 *         description: Server error while fetching UFO locations
 */
router.get('/ufo', async (req, res) => {
  try {
    const locations = await db.getLocations(process.env.UFO_COLLECTION);
    res.json(locations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch UFO locations' });
  }
});

/**
 * @swagger
 * /api/locations/haunted:
 *   get:
 *     summary: Get all haunted place coordinates
 *     description: Fetches all haunted location data from the database.
 *     tags: [Locations]
 *     responses:
 *       200:
 *         description: A list of haunted locations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   coordinates:
 *                     type: object
 *                     properties:
 *                       lat:
 *                         type: number
 *                       lng:
 *                         type: number
 *                   description:
 *                     type: string
 *       500:
 *         description: Server error while fetching haunted locations
 */
router.get('/haunted', async (req, res) => {
  try {
    const locations = await db.getLocations(process.env.HAUNTED_COLLECTION);
    res.json(locations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch haunted locations' });
  }
});


export default router;
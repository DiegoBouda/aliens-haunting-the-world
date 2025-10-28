import express from 'express';
import { db } from '../db/db.js';
const router = express.Router();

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
 * GET /api/locations/ufo
 * Returns coordinates for all UFO sightings.
 * @route GET /api/locations/ufo
 * @returns {Array<Object>} 200 - UFO location data.
 * @throws {500} Error - If database fetch fails.
 */
router.get('/ufo', async (req, res) => {
  try {
    await db.connect(process.env.DB_NAME);
    const locations = await db.getLocations(process.env.UFO_COLLECTION);
    res.json(locations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch UFO locations' });
  }
});

/**
 * GET /api/locations/haunted
 * Returns coordinates for all haunted places.
 * @route GET /api/locations/haunted
 * @returns {Array<Object>} 200 - Haunted location data.
 * @throws {500} Error - If database fetch fails.
 */
router.get('/haunted', async (req, res) => {
  try {
    await db.connect(process.env.DB_NAME);
    const locations = await db.getLocations(process.env.HAUNTED_COLLECTION);
    res.json(locations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch haunted locations' });
  }
});


export default router;
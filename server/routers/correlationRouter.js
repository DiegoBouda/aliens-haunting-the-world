import express from 'express';
import { db } from '../db/db.js';

const router = express.Router();

const validCollections = ['haunted', 'ufo'];

router.get('/nearby', async (req, res) => {
  try {
    const { targetCollection, lng, lat, radius } = req.query;

    if (!validCollections.includes(targetCollection)) {
      return res.status(400).json({ error: 'Invalid collection. Must be "haunted" or "ufo"' });
    }

    if (!lng || !lat || isNaN(lng) || isNaN(lat)) {
      return res.status(400).json({ error: 'Valid longitude and latitude required'});
    }

    if (!radius || isNaN(radius) || radius <= 0) {
      return res.status(400).json({ error: 'Radius must be a positive number (in kilometers)' });
    }

    const coordinates = [parseFloat(lng), parseFloat(lat)];
    const radiusInMeters = parseFloat(radius) * 1000;

    const nearbyLocations = await db.findNearbyLocations(
      targetCollection,
      coordinates,
      radiusInMeters
    );

    const formattedData = nearbyLocations.map(loc => ({
      ...loc,
      distance: `${(loc.distance / 1000).toFixed(1)} km`
    }));

    res.json(formattedData);

  } catch (error) {
    console.error('Error fetching nearby locations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const { collection, search, limit } = req.query;

    if (!validCollections.includes(collection)) {
      return res.status(400).json({ error: 'Invalid collection. Must be "haunted" or "ufo"' });
    }

    if (!search || search.trim().length === 0) {
      return res.status(400).json({ error: 'Search term is required'});
    }

    if (search.length < 2) {
      return res.status(400).json({ error: 'Search term must be at least 2 characters' });
    }

    const limitNum = limit ? parseInt(limit) : 10;
    
    if (limitNum < 1 || limitNum > 100) {
      return res.status(400).json({ error: 'Limit must be between 1 and 100' });
    }

    const locations = await db.searchLocations(
      collection,
      search.trim(),
      limitNum
    );

    res.json(locations);

  } catch (error) {
    console.error('Error searching locations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
import express from 'express';
import { db } from '../db/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { baseCollection, targetCollection, lng, lat, radius } = req.query;

    const validCollections = ['haunted', 'ufo'];
    
    if (!validCollections.includes(baseCollection)) {
      return res.status(400).json({ 
        error: 'Invalid baseCollection. Must be "haunted" or "ufo"' 
      });
    }

    if (!validCollections.includes(targetCollection)) {
      return res.status(400).json({ error: 'Invalid targetCollection. Must be "haunted" or "ufo"'});
    }

    if (!lng || !lat || isNaN(lng) || isNaN(lat)) {
      return res.status(400).json({ error: 'Valid longitude and latitude are required'});
    }

    if (!radius || isNaN(radius) || radius <= 0) {
      return res.status(400).json({ error: 'Radius must be a positive number (in kilometers)' });
    }

    const coordinates = [parseFloat(lng), parseFloat(lat)];
    const radiusInMeters = parseFloat(radius) * 1000;

    const nearbyLocations = await db.findNearbyLocations(
      baseCollection,
      targetCollection,
      coordinates,
      radiusInMeters
    );

    const formattedData = nearbyLocations.map(loc => ({
      ...loc,
      distance: `${(loc.distance / 1000).toFixed(1)} km` 
    }));

    res.json({
      baseCollection,
      targetCollection,
      radiusKm: parseFloat(radius),
      nearbyCount: formattedData.length,
      data: formattedData
    });

  } catch (error) {
    console.error('Error fetching nearby locations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
export default router;
import express from 'express';
import { db } from '../db/db.js';

const router = express.Router();

// await db.connect(process.env.DB_NAME);
// db.setCollection(process.env.UFO_COLLECTION);

/**
 * GET /api/ufo
 * Fetches all UFO sighting records from the database.
 * @route GET /api/ufo
 * @returns {Array<Object>} 200 - Array of UFO documents.
 * @throws {500} Error - Server error retrieving UFOs.
 */
router.get('/', async (req, res) => {
  try{
    const ufos = await db.readAll(process.env.UFO_COLLECTION);
    res.json(ufos);
  }catch(err){
    res.status(500).json({error: 'Error getting UFOs' + err});
  }
});

router.post('/filteredByTime', async (req, res) => {
  const { start, end, states } = req.body;
  try {
    await db.setCollection(process.env.UFO_COLLECTION);
    const results = await db.collection.find({
      datetime: { $gte: new Date(start), $lte: new Date(end) },
      state: { $in: states }
    }).project({ _id: 0, city: 1, state: 1, shape: 1, latitude: 1, longitude: 1 }).toArray();
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching UFO data: ' + err });
  }
});


export default router;
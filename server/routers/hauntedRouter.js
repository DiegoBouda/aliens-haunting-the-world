import express from 'express';
import { db } from '../db/db.js';
import { ObjectId } from 'mongodb';

const router = express.Router();

// await db.connect(process.env.DB_NAME);
// db.setCollection(process.env.HAUNTED_COLLECTION);

/**
 * GET /api/haunted
 * Fetches all haunted place records from the database.
 * @route GET /api/haunted
 * @returns {Array<Object>} 200 - Array of haunted place documents.
 * @throws {500} Error - Server error retrieving haunted places.
 */
router.get('/', async (req, res) => {
  try{
    const haunted = await db.readAll(process.env.HAUNTED_COLLECTION);
    res.json(haunted);
  }catch(err){
    res.status(500).json({error: 'Error getting Haunted Places' + err});
  }
});
/**
 * GET /api/haunted/client_stub
 * Returns a small subset (5) of haunted place records for client testing.
 * @route GET /api/haunted/client_stub
 * @returns {Array<Object>} 200 - Array of haunted place documents.
 * @throws {500} Error - Server error retrieving haunted places.
 */
router.get('/client_stub', async (req, res) => {
  try {
    const coupleHaunted = await db.findLimited(process.env.HAUNTED_COLLECTION, 5);
    res.json(coupleHaunted);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});


router.get('/bare-info', async (req, res) => {
  try {
    const haunted = await db.readAll(process.env.HAUNTED_COLLECTION, {
      projection: { 'location.coordinates': 1, _id: 0 } 
    });
    res.json(haunted);
  } catch (err) {
    res.status(500).json({ error: 'Error getting Haunted Places: ' + err });
  }
});


router.get('/bare-info-SMALL', async (req, res) => {
  try {
    const coupleHaunted = await db.findLimited(
      process.env.HAUNTED_COLLECTION,
      5,
      {
        projection: { _id: 1, 'location.coordinates': 1 }
      }
    );

    const simplified = coupleHaunted.map(p => ({
      id: p._id?.toString(),
      coordinates: p.location?.coordinates
    }));

    res.json(simplified);
  } catch (err) {
    console.error('Error fetching small haunted info:', err);
    res.status(500).json({ error: 'Server error: ' + err });
  }
});



router.get('/byId/:id', async (req, res) => {
  console.log('GETTING HAUNTED INFO FOR POPUP');
  try {
    const id = req.params.id;
    await db.setCollection(process.env.HAUNTED_COLLECTION);
    const place = await db.collection.findOne({ _id: new ObjectId(id) });

    if (!place) {
      return res.status(404).json({ error: 'Haunted place not found' });
    }

    res.json(place);
  } catch (err) {
    console.error('Error fetching haunted place by ID:', err);
    res.status(500).json({ error: 'Error fetching haunted place by ID: ' + err });
  }
});


export default router;
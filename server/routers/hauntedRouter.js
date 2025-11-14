import express from 'express';
import { db } from '../db/db.js';
import { ObjectId } from 'mongodb';

const router = express.Router();

const statesMap = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas',
  CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware',
  FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho',
  IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas',
  KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
  MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi',
  MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada',
  NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York',
  NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma',
  OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah',
  VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia',
  WI: 'Wisconsin', WY: 'Wyoming'
};


// await db.connect(process.env.DB_NAME);
// db.setCollection(process.env.HAUNTED_COLLECTION);

/**
 * @swagger
 * tags:
 *   name: Haunted
 *   description: Endpoints for haunted place records
 */


/**
 * @swagger
 * /api/haunted:
 *   get:
 *     summary: Fetch all haunted place records
 *     tags: [Haunted]
 *     responses:
 *       200:
 *         description: Array of haunted place documents
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *       500:
 *         description: Server error retrieving haunted places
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

/**
 * @swagger
 * /api/haunted/bare-info:
 *   get:
 *     summary: Fetch only coordinates of all haunted places
 *     tags: [Haunted]
 *     responses:
 *       200:
 *         description: Array of coordinates
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   location:
 *                     type: object
 *                     properties:
 *                       coordinates:
 *                         type: array
 *                         items:
 *                           type: number
 *       500:
 *         description: Error retrieving haunted places
 */
router.get('/bare-info/:state', async (req, res) => {
  console.log('GETTING HAUNTED FOR ', req.params);
  try {
    let { state } = req.params;
    if (!state) {
      return res.status(400).json({ error: 'State is required' });
    }
    state = state.trim();

    let normalizedState = state;

    if (state.length === 2) {
      // If it's an abbreviation, convert to full state name
      const upper = state.toUpperCase();
      if (!statesMap[upper]) {
        return res.status(400).json({ error: 'Invalid state abbreviation' });
      }
      normalizedState = statesMap[upper];
    } else {
      // If it's a full state name, validate it exists
      const entry = Object.values(statesMap).find(
        name => name.toLowerCase() === state.toLowerCase()
      );
      if (!entry) {
        return res.status(400).json({ error: 'Invalid state name' });
      }
      normalizedState = entry;
    }

    await db.setCollection(process.env.HAUNTED_COLLECTION);

    const haunted = await db.collection.find(
      { state: { $regex: `^${normalizedState}$`, $options: 'i' } } // case-insensitive
    ).project({
      _id: 1,
      'location.coordinates': 1
    }).toArray();

    res.json(haunted);
  } catch (err) {
    res.status(500).json({ error: 'Error getting Haunted Places: ' + err });
  }
});


/**
 * @swagger
 * /api/haunted/bare-info-SMALL:
 *   get:
 *     summary: Fetch a small subset (5) of haunted places with minimal info
 *     tags: [Haunted]
 *     responses:
 *       200:
 *         description: Array of simplified haunted place info
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   coordinates:
 *                     type: array
 *                     items:
 *                       type: number
 *       500:
 *         description: Server error retrieving haunted places
 */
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


/**
 * @swagger
 * /api/haunted/byId/{id}:
 *   get:
 *     summary: Fetch a haunted place by its ID
 *     tags: [Haunted]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the haunted place
 *     responses:
 *       200:
 *         description: Haunted place document
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       404:
 *         description: Haunted place not found
 *       500:
 *         description: Error fetching haunted place
 */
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
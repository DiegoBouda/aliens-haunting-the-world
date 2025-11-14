import express from 'express';
import { db } from '../db/db.js';
import { ObjectId } from 'mongodb';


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


const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: UFO
 *   description: Endpoints for UFO sightings
 */

/**
 * @swagger
 * /api/ufo:
 *   get:
 *     summary: Get all UFO sightings
 *     tags: [UFO]
 *     responses:
 *       200:
 *         description: List of all UFO sightings
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   datetime:
 *                     type: string
 *                   state:
 *                     type: string
 *                   location:
 *                     type: object
 *                     properties:
 *                       coordinates:
 *                         type: array
 *                         items:
 *                           type: number
 *       500:
 *         description: Server error fetching UFO sightings
 */
router.get('/', async (req, res) => {
  try {
    const ufos = await db.readAll(process.env.UFO_COLLECTION);
    res.json(ufos);
  } catch (err) {
    res.status(500).json({ error: 'Error getting UFOs: ' + err });
  }
});

/**
 * @swagger
 * /api/ufo/filteredByTimeAndState:
 *   post:
 *     summary: Filter UFO sightings by date range and states
 *     tags: [UFO]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               start:
 *                 type: string
 *                 format: date
 *                 description: Start date for filtering
 *                 example: "2000-01-01"
 *               end:
 *                 type: string
 *                 format: date
 *                 description: End date for filtering
 *                 example: "2020-12-31"
 *               states:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: List of US state codes to filter (or "DISPLAY ALL" for all states)
 *                 example: ["CA", "TX"]
 *     responses:
 *       200:
 *         description: Filtered UFO sightings with coordinates
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   latitude:
 *                     type: number
 *                   longitude:
 *                     type: number
 *       500:
 *         description: Server error filtering UFO sightings
 */
router.post('/filteredByTimeAndState', async (req, res) => {
  const { start, end, states } = req.body;
  console.log({ start, end, states });

  try {
    await db.setCollection(process.env.UFO_COLLECTION);

    const startDate = new Date(start);
    const endDate = new Date(end);

    const pipeline = [
      {
        $addFields: {
          parsedDate: {
            $dateFromString: {
              dateString: '$datetime',
              format: '%m/%d/%Y %H:%M',
              onError: null,
              onNull: null
            }
          }
        }
      },
      {
        $match: {
          parsedDate: { $gte: startDate, $lte: endDate },
          ...(Array.isArray(states) && !states.includes('DISPLAY ALL')
            ? { state: { $in: states.map(s => s.toLowerCase()) } }
            : typeof states === 'string' && states.toUpperCase() !== 'DISPLAY ALL'
              ? { state: { $in: [states.toLowerCase()] } }
              : {})
        }
      },
      {
        $project: {
          _id: 1,
          latitude: { $toDouble: { $arrayElemAt: ['$location.coordinates', 1] } },
          longitude: { $toDouble: { $arrayElemAt: ['$location.coordinates', 0] } }
        }
      }
    ];


    const results = await db.collection.aggregate(pipeline).toArray();
    console.log('results length:', results.length);
    console.log(results[0]);
    res.json(results);
  } catch (err) {
    console.error('Error fetching UFO data:', err);
    res.status(500).json({ error: 'Error fetching UFO data: ' + err });
  }
});

/**
 * @swagger
 * /api/ufo/byId/{id}:
 *   get:
 *     summary: Get a single UFO sighting by ID
 *     tags: [UFO]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ObjectId of the UFO sighting
 *     responses:
 *       200:
 *         description: UFO sighting details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 datetime:
 *                   type: string
 *                 state:
 *                   type: string
 *                 location:
 *                   type: object
 *                   properties:
 *                     coordinates:
 *                       type: array
 *                       items:
 *                         type: number
 *       404:
 *         description: UFO sighting not found
 *       500:
 *         description: Server error fetching UFO sighting
 */
router.get('/byId/:id', async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    await db.setCollection(process.env.UFO_COLLECTION);
    const sighting = await db.collection.findOne({ _id: new ObjectId(id) });

    if (!sighting) {
      return res.status(404).json({ error: 'Sighting not found' });
    }

    res.json(sighting);
  } catch (err) {
    console.error('Error fetching sighting by ID:', err);
    res.status(500).json({ error: 'Error fetching sighting by ID: ' + err });
  }
});


router.get('/bare-info/:state', async (req, res) => {
  console.log('GETTING UFO FOR ', req.params);
  try {
    let { state } = req.params;
    if (!state) {
      return res.status(400).json({ error: 'State is required' });
    }
    state = state.trim();

    let normalizedState = state;

    if (state.length > 2) {
      // find entry where value matches state name
      const entry = Object.entries(statesMap)
        .find(([abbr, name]) => name.toLowerCase() === state.toLowerCase());

      console.log(entry);

      if (!entry) {
        return res.status(400).json({ error: 'Invalid state name' });
      }
      normalizedState = entry[0]; // store abbreviation
    } else {
      const upper = state.toUpperCase();
      if (!statesMap[upper]) {
        return res.status(400).json({ error: 'Invalid state abbreviation' });
      }
      normalizedState = upper;
    }


    await db.setCollection(process.env.UFO_COLLECTION);

    const ufos = await db.collection.find(
      { state: normalizedState.toLowerCase() },
      {
        projection: {
          _id: 1,
          'location.coordinates': 1
        }
      }
    ).toArray();

    res.json(ufos);
    console.log(ufos);

  } catch (err) {
    res.status(500).json({ error: 'Error getting UFO sightings: ' + err });
  }
});



export default router;

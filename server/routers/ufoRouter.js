import express from 'express';
import { db } from '../db/db.js';
import { ObjectId } from 'mongodb';


const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const ufos = await db.readAll(process.env.UFO_COLLECTION);
    res.json(ufos);
  } catch (err) {
    res.status(500).json({ error: 'Error getting UFOs: ' + err });
  }
});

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


export default router;

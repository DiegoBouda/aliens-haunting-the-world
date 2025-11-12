import express from 'express';
import { db } from '../db/db.js';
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

/**
 * @swagger
 * tags:
 *   name: Statistics
 *   description: Regional statistics for UFO and haunted locations
 */


router.get('/test', (req, res) => {
  const { groupBy } = req.query;
  // eslint-disable-next-line no-console
  console.log('Received groupBy param:', groupBy);

  // Stub (mock) data
  const sampleStats = [
    { area: 'California', ufo: 12, haunted: 8 },
    { area: 'New Mexico', ufo: 20, haunted: 2 },
    { area: 'Texas', ufo: 15, haunted: 5 },
  ];

  res.json(sampleStats);
});

/**
 * @swagger
 * /api/statistics/regional:
 *   get:
 *     summary: Retrieves combined UFO and haunted location statistics grouped by state or region
 *     tags: [Statistics]
 *     parameters:
 *       - in: query
 *         name: groupBy
 *         schema:
 *           type: string
 *           enum: [state, region]
 *           default: state
 *         required: false
 *         description: Determines how the data should be grouped (default is "state")
 *     responses:
 *       200:
 *         description: Combined statistics for UFO and haunted sightings
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   area:
 *                     type: string
 *                     example: California
 *                   ufo:
 *                     type: integer
 *                     example: 15
 *                   haunted:
 *                     type: integer
 *                     example: 10
 *       500:
 *         description: Error retrieving statistics
 */
router.get('/', async (req, res) => {
  try{
    const groupBy = req.query.groupBy || 'state';
    await db.setCollection('ufo');
    const ufoStats = await db.getUfoStats(groupBy);
    
    await db.setCollection('haunted'); 
    const hauntedStats = await db.getHauntedStats(groupBy);

    const statsMap = {};
    let statsArray = [];
    if (groupBy === 'state') {
      
      ufoStats.forEach(ufo => {
        const area = statesMap[ufo.area.toUpperCase()] || ufo.area;
        if (!statsMap[area]) statsMap[area] = { area, ufo: 0, haunted: 0 };
        statsMap[area].ufo = ufo.ufoCount;
      });

      hauntedStats.forEach(haunted => {
        const area = haunted.area; 
        if (!statsMap[area]) statsMap[area] = { area, ufo: 0, haunted: 0 };
        statsMap[area].haunted = haunted.hauntedCount;
      });

      statsArray = Object.values(statsMap).sort((a, b) => a.area.localeCompare(b.area));
    }

    //Ignoring DC and Washington DC as they are not states but a district. 
    // Also took into account its data which was minimal so decided to ignore it
    statsArray = statsArray.filter(stat =>
      stat.area.toLowerCase() !== 'dc' && stat.area.toLowerCase() !== 'washington dc'
    );

    //Also the merged data if we decide to keep washington dc
    /*
    const merged = {};

    for (const stat of statsArray) {
      let areaKey = stat.area.toLowerCase().replace(/\s+/g, '');
      let areaName = stat.area;

      if (areaKey === 'dc' || areaKey === 'washingtondc') {
        areaKey = 'washingtondc';
        areaName = 'Washington DC';
      }

      if (!merged[areaKey]) merged[areaKey] = { area: areaName, ufo: 0, haunted: 0 };

      merged[areaKey].ufo += stat.ufo;
      merged[areaKey].haunted += stat.haunted;
    }
    statsArray = Object.values(merged);
    */
    res.json(statsArray);
  } catch(error) {
    console.error('Error getting stats:', error);
    res.status(500).json({ error: 'Error getting stats' });
  }
});
export default router;
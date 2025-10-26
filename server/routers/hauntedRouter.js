
import express from 'express';
import { db } from '../db/db.js';
import process from 'node:process';
process.loadEnvFile();

const router = express.Router();

// await db.connect(process.env.DB_NAME);
// db.setCollection(process.env.HAUNTED_COLLECTION);

router.get('/', async (req, res) => {
  try{
    const haunted = await db.readAll(process.env.HAUNTED_COLLECTION);
    res.json(haunted);
  }catch(err){
    res.status(500).json({error: 'Error getting Haunted Places' + err});
  }
});

router.get('/client_stub', async (req, res) => {
  try {
    const coupleHaunted = await db.findLimited(process.env.HAUNTED_COLLECTION, 5);
    res.json(coupleHaunted);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

export default router;
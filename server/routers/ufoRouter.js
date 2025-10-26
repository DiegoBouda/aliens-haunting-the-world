
import express from 'express';
import { db } from '../db/db.js';
import process from 'node:process';
process.loadEnvFile();

const router = express.Router();

// await db.connect(process.env.DB_NAME);
// db.setCollection(process.env.UFO_COLLECTION);

router.get('/', async (req, res) => {
  try{
    const ufos = await db.readAll(process.env.UFO_COLLECTION);
    res.json(ufos);
  }catch(err){
    res.status(500).json({error: 'Error getting UFOs' + err});
  }
});

export default router;
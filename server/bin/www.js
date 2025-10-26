/* eslint-disable no-console */
import process from 'node:process';
process.loadEnvFile();

import app from '../app.js';
import { db } from '../db/db.js';
const port = process.env.PORT || 3000;

try{
  await db.connect(process.env.DB_NAME);
  console.log('Connected to MongoDB database: ' + process.env.DB_NAME);
  await db.setCollection(process.env.HAUNTED_COLLECTION);
} catch(err){
  console.error(err);
  process.exit(1);
}

const server = app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

//Shut down gracefully by supporting the SIGTERM and SIGINT
//signals. Here is where you will be closing the db connection

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    if (db) {
      db.close();
    }
    console.log('HTTP server closed');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    if (db) {
      db.close();
    }
    console.log('HTTP server closed');
  });
});

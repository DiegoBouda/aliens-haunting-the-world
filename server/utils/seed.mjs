import { MongoClient } from 'mongodb';
import * as fs from 'fs/promises';
import dotenv from 'dotenv';

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);


dotenv.config({ quiet: true });

const uri = process.env.ATLAS_URI_DEV || process.env.ATLAS_URI_PROD;
let client;
if (uri) {
  client = new MongoClient(uri);
}

/**
 * Parse a line of a CSV file into an array of strings.
 * This function handles quoted strings and escaped characters.
 * @param {string} line - The line of the CSV file to parse.
 * @returns {Array<string>} - An array of strings, where each string is a field in the CSV line.
 */
export function parseLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"' && line[i - 1] !== '\\') {
      inQuotes = !inQuotes;
      continue; 
    }

    if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim()); 
  return result;
}

/**
 * Loads a CSV file and returns an array of objects, where each object
 * corresponds to a line in the CSV file. The keys of the objects are the
 * headers of the CSV file, and the values are the corresponding values in
 * each line.
 * @param {string} path - The path to the CSV file.
 * @returns {Promise<Array<Object>>} - A promise that resolves to an array
 *   of objects, where each object represents a line in the CSV file.
 */
export async function loadCSV(path) {
  const raw = await fs.readFile(path, 'utf-8');
  const lines = raw.trim().split(/\r?\n/);
  const headers = parseLine(lines[0]);

  return lines.slice(1).map((line) => {
    const parts = parseLine(line);
    const obj = {};
    headers.forEach((h, i) => obj[h.trim()] = parts[i] ? parts[i].trim() : '');
    return obj;
  });
}


/**
 * Filters and converts an array of haunted place records into a format
 * suitable for sending to the client.
 * Records are filtered to only include those with valid latitude and
 * longitude, and which are located in the United States.
 * The resulting objects have the following properties:
 * - city: The city where the haunted place is located.
 * - state: The state where the haunted place is located.
 * - description: A description of the haunted place.
 * - location: A GeoJSON Point object with the haunted place's coordinates.
 * @param {Array<Object>} records - The array of haunted place records to filter and convert.
 * @returns {Array<Object>} - The filtered and converted array of haunted place records.
 */
export function cleanHaunted(records) {
  return records
    .filter((r) => {
      const lat = Number(r.latitude);
      const lon = Number(r.longitude);
      return (
        !isNaN(lat) &&
        !isNaN(lon) &&
        r.country.toLowerCase() === 'united states'
      );
    })
    .map((r) => ({
      city: r.city,
      state: r.state,
      description: r.description,
      location: { type: 'Point', coordinates: [Number(r.longitude), Number(r.latitude)] },
    }));
}

/**
 * Filters and converts an array of UFO sighting records into a format
 * suitable for sending to the client.
 * Records are filtered to only include those with valid latitude and
 * longitude, and which are located in the United States.
 * The resulting objects have the following properties:
 * - datetime: The date and time of the UFO sighting.
 * - city: The city where the UFO sighting occurred.
 * - state: The state where the UFO sighting occurred.
 * - shape: The shape of the UFO.
 * - duration: The duration of the UFO sighting in seconds.
 * - comments: Any comments left by the witness.
 * - location: A GeoJSON Point object with the UFO sighting's coordinates.
 * @param {Array<Object>} records - The array of UFO sighting records to filter and convert.
 * @returns {Array<Object>} - The filtered and converted array of UFO sighting records.
 */
export function cleanUfo(records) {
  return records
    .filter((r) => {
      const lat = Number(r.latitude);
      const lon = Number(r.longitude);
      return !isNaN(lat) && !isNaN(lon) && r.country.toLowerCase() === 'us';
    })
    .map((r) => ({
      datetime: r.datetime,
      city: r.city,
      state: r.state,
      shape: r.shape,
      duration: r['duration (seconds)'],
      comments: r.comments,
      location: { type: 'Point', coordinates: [Number(r.longitude), Number(r.latitude)] },
    }));
}

/**
 * Seeds the database with data from the haunted_places.csv and ufo_sightings.csv files.
 * This function should only be called once, when the database is first set up.
 * It deletes all existing records in the haunted and ufo collections, and then inserts
 * the records from the CSV files into the collections.
 * The function logs the number of records inserted into each collection.
 * @throws {Error} - If there is an error connecting to the database, or if there is an error
 * inserting the records into the collections.
 */
export async function seed() {
  if (!client) {
    console.log('No database URI configured, skipping seed');
    return;  
  }
  try {
    await client.connect();
    const db = client.db('proj');
    const hauntedCol = db.collection('haunted');
    const ufoCol = db.collection('ufo');

    const hauntedRaw = await loadCSV('./server/data/haunted_places.csv');
    const ufoRaw = await loadCSV('./server/data/ufo_sightings.csv');

    console.log('Raw');
    console.log(hauntedRaw.length);
    console.log(ufoRaw.length);

    const haunted = cleanHaunted(hauntedRaw);
    const ufo = cleanUfo(ufoRaw);
    console.log('Clean');
    console.log(haunted.length);
    console.log(ufo.length);


    await hauntedCol.deleteMany({});
    await ufoCol.deleteMany({});

    await hauntedCol.insertMany(haunted);
    await ufoCol.insertMany(ufo);

    console.log(`Inserted ${haunted.length} haunted and ${ufo.length} UFO records`);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

if (path.resolve(process.argv[1]) === __filename && process.env.NODE_ENV !== 'test') {
  seed();
}
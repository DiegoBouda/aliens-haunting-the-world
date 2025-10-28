import { MongoClient, ServerApiVersion } from 'mongodb';
import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve('../.env') });
const dbUrl = process.env.ATLAS_URI_DEV;

let instance = null;

class DB {
  constructor() {
    //instance is the singleton, defined in outer scope
    if (!instance) {
      instance = this;
      this.mongoClient = null;
      this.db = null;
      this.collection = null;
    }
    return instance;
  }
  //Only connect to database if not already connected
  async connect(dbName) {
    if (instance.db){
      return;
    }
    this.mongoClient = new MongoClient(dbUrl, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      }
    });
    await instance.mongoClient.connect();
    instance.db = await instance.mongoClient.db(dbName);
    // Send a ping to confirm a successful connection
    await instance.mongoClient.db(dbName).command({ ping: 1 });
    console.log('Successfully connected to MongoDB database ' + dbName);
  }
  //set the collection desired
  async setCollection(collectionName) {
    instance.collection = await instance.db.collection(collectionName);
  }
  //close the connection when gracefully shutting down
  async close() {
    await instance.mongoClient.close();
    this.db = null;
    this.collection = null;
  }
  //your additional queries here
  
  /**
   * Read all documents from the collection.
   * @returns {Promise<Array<Object>>} Resolves with an array of documents without the _id field.
   */
  readAll() {
    return instance.collection.find().project({ _id: 0 }).toArray();
  }
  
  /**
   * Retrieves statistics about haunted locations, grouped by the specified field.
   * @param {string} [groupBy='state'] - The field to group the results by. Defaults to 'state'.
   * @returns {Promise<Array<Object>>} - Resolves with an array of objects containing the area 
   * and the count of haunted locations.
   * 
   * @throws {Error} If the collection is not set.
   */
  getHauntedStats(groupBy = 'state') {
    if (!instance.collection) {
      throw new Error('Collection is not set');
    } else {
      return instance.collection.aggregate([
        { $group: { _id: `$${groupBy}`, count: { $sum: 1 } } },
        { $project: { _id: 0, area: '$_id', hauntedCount: `$count` } },
        { $sort: { hauntedCount: -1 } }
      ]).toArray();
    }
  }
  /**
   * Retrieves statistics about UFO sightings, grouped by the specified field.
   * @param {string} [groupBy='state'] - The field to group the results by. Defaults to 'state'.
   * @returns {Promise<Array<Object>>} - Resolves with an array of objects containing the area 
   * and the count of UFO sightings.
   * 
   * @throws {Error} If the collection is not set.
   */
  getUfoStats(groupBy = 'state') {
    if (!instance.collection) {
      throw new Error('Collection is not set');
    } else {
      return instance.collection.aggregate([
        { $group: { _id: `$${groupBy}`, count: { $sum: 1 } } },
        { $project: { _id: 0, area: '$_id', ufoCount: `$count` } },
        { $sort: { count: -1 } }
      ]).toArray();
    }
    
  }

  /**
   * Retrieves locations from the specified collection.
   * @param {string} collectionName - The name of the collection to retrieve locations from.
   * @returns {Promise<Array<Object>>} - Resolves with an array of objects containing the
   * type and coordinates of the locations.
   * 
   * @throws {Error} If the collection name is not defined.
   */
  async getLocations(collectionName) {
    if (!collectionName) {
      throw new Error('Collection name not defined');
    }

    await this.setCollection(collectionName);

    const results = await instance.collection.aggregate([
      {
        $match: {
          'location.type': 'Point',
          'location.coordinates': { $exists: true, $type: 'array' }
        }
      },
      {
        $project: {
          _id: 0,
          coordinates: '$location.coordinates'
        }
      }
    ]).toArray();

    return results.map(doc => ({
      type: collectionName,
      coordinates: doc.coordinates
    }));
  }


  /**
   * Finds a limited number of documents in the specified collection.
   * @param {string} collectionName - The name of the collection to search in.
   * @param {number} [limit=5] - The maximum number of documents to return.
   * @returns {Promise<Array<Object>>} - Resolves with an array of objects 
   * containing the found documents.
   */
  findLimited(collectionName, limit = 5) {
    return instance.db.collection(collectionName).find({}).limit(limit).toArray();
  }
}

export const db = new DB();

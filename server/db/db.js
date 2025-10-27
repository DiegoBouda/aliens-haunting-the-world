/* eslint-disable no-console */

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
  readAll() {
    return instance.collection.find().project({ _id: 0 }).toArray();
  }
  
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
  // readAll(collectionName) {
  //   return instance.db.collection(collectionName).find().project({ _id: 0 }).toArray();
  // }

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


  findLimited(collectionName, limit = 5) {
    return instance.db.collection(collectionName).find({}).limit(limit).toArray();
  }
}

export const db = new DB();

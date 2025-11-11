/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import sinon from 'sinon';
import app from '../app.js';
import { db } from '../db/db.js';

let stubReadAll;

describe('UFO Router', () => {
  before(() => {
    sinon.stub(db, 'connect').resolves();
    
    stubReadAll = sinon.stub(db, 'readAll');

    stubReadAll.resolves([
      { name: 'a', location: 'Area 51' },
      { name: 'b', location: 'Roswell' }
    ]);
  });

  it('should get all UFOs', async () => {
    const res = await request(app).get('/api/ufo/');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal([
      { name: 'a', location: 'Area 51' },
      { name: 'b', location: 'Roswell' }
    ]);
  });

  it('should return 500 if db.readAll fails', async () => {
    stubReadAll.rejects(new Error('DB error'));

    const res = await request(app).get('/api/ufo/');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.include('Error getting UFOs');

    stubReadAll.resolves([
      { name: 'a', location: 'Area 51' },
      { name: 'b', location: 'Roswell' }
    ]);
  });

  after(() => {
    stubReadAll.restore();
    sinon.restore();
  });

  it('should return a UFO sighting by ID', async () => {
    const fakeSighting = { _id: '507f1f77bcf86cd799439011', name: 'Test UFO' };
    const setCollectionStub = sinon.stub(db, 'setCollection').resolves();
    const findOneStub = sinon.stub().resolves(fakeSighting);
    db.collection = { findOne: findOneStub };

    const res = await request(app).get(`/api/ufo/byId/${fakeSighting._id}`);
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal(fakeSighting);

    setCollectionStub.restore();
  });

  it('should return 404 if sighting not found', async () => {
    const setCollectionStub = sinon.stub(db, 'setCollection').resolves();
    const findOneStub = sinon.stub().resolves(null);
    db.collection = { findOne: findOneStub };

    const res = await request(app).get('/api/ufo/byId/507f1f77bcf86cd799439012');
    expect(res.status).to.equal(404);
    expect(res.body.error).to.equal('Sighting not found');

    setCollectionStub.restore();
  });

  it('should return 500 if database call fails', async () => {
    const setCollectionStub = sinon.stub(db, 'setCollection').resolves();
    const findOneStub = sinon.stub().rejects(new Error('DB error'));
    db.collection = { findOne: findOneStub };

    const res = await request(app).get('/api/ufo/byId/507f1f77bcf86cd799439013');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.include('Error fetching sighting by ID');

    setCollectionStub.restore();
  });
});
/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import app from '../app.js';
import { db } from '../db/db.js'; 
import sinon from 'sinon';

let stubGetLocations;

describe('GET /api/locations', () => {
  beforeEach(() => {
    sinon.stub(db, 'connect').resolves();
    stubGetLocations = sinon.stub(db, 'getLocations'); 
    stubGetLocations.resolves([
      { name: 'Test UFO', type: 'ufo', state: 'TestState' }
    ]);
  });

  it('should return stubbed UFO locations', async () => {
    const res = await request(app).get('/api/locations/ufo');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal([
      { name: 'Test UFO', type: 'ufo', state: 'TestState' }
    ]);
  });

  it('should return 500 if db.getLocations UFO fails', async () => {
    stubGetLocations.rejects(new Error('DB error'));
    
    const res = await request(app).get('/api/locations/ufo');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.include('Failed to fetch UFO locations');
  });

  it('should return stubbed Haunted locations', async () => {
    const res = await request(app).get('/api/locations/haunted');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal([
      { name: 'Test UFO', type: 'ufo', state: 'TestState' }
    ]);
  });

  it('should return 500 if db.getLocations Haunted fails', async () => {
    stubGetLocations.rejects(new Error('DB error'));
    
    const res = await request(app).get('/api/locations/haunted');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.include('Failed to fetch haunted locations');
  });
  
  it('should return an array of locations', async () => {
    const res = await request(app).get('/api/locations');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('should include location properties like name, type, and coordinates', async () => {
    const res = await request(app).get('/api/locations');
    const first = res.body[0];
    expect(first).to.have.keys(['name', 'type', 'state', 'coordinates', 'date', 'description']);
  });

  it.skip('should filter by type when provided', async () => {
    const res = await request(app).get('/api/locations?type=ufo');
    res.body.forEach((loc) => expect(loc.type).to.equal('ufo'));
  });

  afterEach(() => {
    stubGetLocations.restore();
    sinon.restore();
  });
});
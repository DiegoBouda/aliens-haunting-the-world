/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import app from '../app.js';
import { db } from '../db/db.js';
import sinon from 'sinon';

let stubGetUFOStats;
let stubGetHauntedStats;

describe('GET /api/statistics/regional', () => {
  beforeEach(() => {
    sinon.stub(db, 'connect').resolves();
    stubGetUFOStats = sinon.stub(db, 'getUfoStats');
    stubGetHauntedStats = sinon.stub(db, 'getHauntedStats');

    stubGetUFOStats.resolves([
      { area: 'Area 1', count: 10 },
      { area: 'Area 2', count: 5 }
    ]);

    stubGetHauntedStats.resolves([
      { area: 'Area 1', count: 7 },
      { area: 'Area 2', count: 3 }
    ]);
  });
  
  it('should return an array of stats', async () => {
    const res = await request(app).get('/api/statistics/regional/test');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('should include area and count keys', async () => {
    const res = await request(app).get('/api/statistics/regional/test');
    expect(res.body[0]).to.have.keys(['area', 'ufo', 'haunted']);
  });

  it.skip('should group results based on query param groupBy', async () => {
    const res = await request(app).get('/api/statistics/regional?groupBy=state');
    expect(res.body).to.be.an('array');
  });

  afterEach(() => {
    stubGetUFOStats.restore();
    stubGetHauntedStats.restore();
    sinon.restore();
  });
});
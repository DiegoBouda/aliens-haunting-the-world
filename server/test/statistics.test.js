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
    sinon.stub(db, 'setCollection').resolves();
    stubGetUFOStats = sinon.stub(db, 'getUfoStats');
    stubGetHauntedStats = sinon.stub(db, 'getHauntedStats');

    stubGetUFOStats.resolves([
      { area: 'California', ufoCount: 10 },
      { area: 'Nevada', ufoCount: 5 }
    ]);

    stubGetHauntedStats.resolves([
      { area: 'California', hauntedCount: 7 },
      { area: 'Nevada', hauntedCount: 3 }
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

  it('should correctly merge ufo and haunted stats by area', async () => {
    const res = await request(app).get('/api/statistics/regional');
    expect(res.status).to.equal(200);

    const california = res.body.find(s => s.area === 'California');
    const nevada = res.body.find(s => s.area === 'Nevada');

    expect(california).to.deep.equal({ area: 'California', ufo: 10, haunted: 7 });
    expect(nevada).to.deep.equal({ area: 'Nevada', ufo: 5, haunted: 3 });
  });

  it('should return 500 if an error occurs while fetching stats', async () => {
    stubGetUFOStats.rejects(new Error('Database error'));

    const res = await request(app).get('/api/statistics/regional');
    expect(res.status).to.equal(500);
    expect(res.body).to.have.property('error', 'Error getting stats');
  });

  afterEach(() => {
    stubGetUFOStats.restore();
    stubGetHauntedStats.restore();
    sinon.restore();
  });
});
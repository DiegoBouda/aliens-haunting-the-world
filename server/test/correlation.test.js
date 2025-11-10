/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import sinon from 'sinon';
import app from '../app.js';
import { db } from '../db/db.js';

let stubFindNearbyLocations;
let stubSearchLocations;

describe('Correlation Router', () => {
  before(() => {
    stubFindNearbyLocations = sinon.stub(db, 'findNearbyLocations');
    stubSearchLocations = sinon.stub(db, 'searchLocations');

    stubFindNearbyLocations.resolves([
      { name: 'Location A', type: 'ufo', distance: 1200 },
      { name: 'Location B', type: 'haunted', distance: 2500 }
    ]);

    stubSearchLocations.resolves([
      { name: 'texas', type: 'ufo' },
      { name: 'texas', type: 'haunted' }
    ]);
  });

  it('should get nearby locations based on coordinates', async () => {
    const res = await request(app).get(
      '/api/correlation/nearby?targetCollection=ufo&lat=34.05&lng=-118.25&radius=5'
    );
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal([
      { name: 'Location A', type: 'ufo', distance: '1.2 km' },
      { name: 'Location B', type: 'haunted', distance: '2.5 km' }
    ]);
  });

  it('should search locations based on query', async () => {
    const res = await request(app).get('/api/correlation?collection=ufo&search=texas');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal([
      { name: 'texas', type: 'ufo' },
      { name: 'texas', type: 'haunted' }
    ]);
  });

  after(() => {
    stubFindNearbyLocations.restore();
    stubSearchLocations.restore();
    sinon.restore();
  });
});
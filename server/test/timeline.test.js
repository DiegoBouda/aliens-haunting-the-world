/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import express from 'express';
import timelineRouter from '../routers/timelineRouter.js';
import sinon from 'sinon';
import { db } from '../db/db.js';


const app = express();
app.use('/api/timeline', timelineRouter);

describe('GET /api/timeline', () => {
  
  it('should return an array of timeline data', async () => {
    const res = await request(app).get('/api/timeline');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('should contain date, ufo, and haunted keys', async () => {
    const res = await request(app).get('/api/timeline');
    expect(res.body[0]).to.have.keys(['date', 'ufo', 'haunted']);
  });

  it.skip('should filter data by date range when provided', async () => {
    const res = await request(app).get('/api/timeline?startDate=2000-01-01&endDate=2020-01-01');
    expect(res.body.length).to.be.greaterThan(0);
  });


  it('should return the correct start and end datetime for /timeRange', async () => {
    sinon.stub(db, 'setCollection').resolves();
    const toArrayStub = sinon.stub()
      .onFirstCall().resolves([{ datetime: '2000-01-01T00:00:00Z' }])
      .onSecondCall().resolves([{ datetime: '2020-01-01T00:00:00Z' }]);
    const findStub = sinon.stub().returns({
      sort: sinon.stub().returnsThis(),
      limit: sinon.stub().returnsThis(),
      toArray: toArrayStub
    });
    db.collection = { find: findStub };

    const res = await request(app).get('/api/timeline/timeRange');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({
      start: '2000-01-01T00:00:00Z',
      end: '2020-01-01T00:00:00Z'
    });

    sinon.restore();
  });
});
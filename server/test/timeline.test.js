/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import express from 'express';
import timelineRouter from '../routers/timelineRouter.js';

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
});
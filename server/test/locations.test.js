/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import express from 'express';
import locationsRouter from '../routers/locationsRouter.js';

const app = express();
app.use('/api/locations', locationsRouter);

describe('GET /api/locations', () => {
  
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
});
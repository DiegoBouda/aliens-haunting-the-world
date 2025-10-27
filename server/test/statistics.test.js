// /* eslint-env mocha */
// /* eslint-disable no-undef */
// import request from 'supertest';
// import { expect } from 'chai';
// import express from 'express';
// import statisticsRouter from '../routers/statisticsRouter.js';

// const app = express();
// app.use('/api/statistics/regional', statisticsRouter);

// describe('GET /api/statistics/regional', () => {

//   it('should return an array of stats', async () => {
//     const res = await request(app).get('/api/statistics/regional');
//     expect(res.status).to.equal(200);
//     expect(res.body).to.be.an('array');
//   });

//   it('should include area and count keys', async () => {
//     const res = await request(app).get('/api/statistics/regional');
//     expect(res.body[0]).to.have.keys(['area', 'ufo', 'haunted']);
//   });

//   it.skip('should group results based on query param groupBy', async () => {
//     const res = await request(app).get('/api/statistics/regional?groupBy=state');
//     expect(res.body).to.be.an('array');
//   });
// });
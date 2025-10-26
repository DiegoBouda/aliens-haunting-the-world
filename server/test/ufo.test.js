/* eslint-env mocha */
/* eslint-disable no-undef */
import express from 'express';
import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;
import router from '../routers/ufoRouter.js';
import { db } from '../db/db.js';

describe('UFO Router', () => {
  let app;
  let readAllStub;

  before(() => {
    app = express();
    app.use(express.json());
    app.use('/api/ufos', router);
  });

  beforeEach(() => {
    readAllStub = sinon.stub(db, 'readAll');
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should get all UFOs', async () => {
    const fakeUFOs = [
      { name: 'a', location: 'Area 51' },
      { name: 'b', location: 'Roswell' }
    ];

    readAllStub.resolves(fakeUFOs);

    const res = await request(app).get('/api/ufos/');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal(fakeUFOs);
  });

  it('should return 500 if db.readAll fails', async () => {
    readAllStub.rejects(new Error('DB error'));

    const res = await request(app).get('/api/ufos/');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.include('Error getting UFOs');
  });
});
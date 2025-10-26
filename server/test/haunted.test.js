/* eslint-env mocha */
/* eslint-disable no-undef */
import express from 'express';
import request from 'supertest';
import sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;
import router from '../routers/hauntedRouter.js';
import { db } from '../db/db.js';

describe('Haunted Router', () => {
  let app;
  let readAllStub;
  let collectionFindStub;

  before(() => {
    app = express();
    app.use(express.json());
    app.use('/api/haunted', router);
  });

  beforeEach(() => {
    readAllStub = sinon.stub(db, 'readAll');
    collectionFindStub = sinon.stub(db.collection, 'find');
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should get all haunted places', async () => {
    const fakeHaunted = [{ name: 'Place 1' }, { name: 'Place 2' }];
    readAllStub.resolves(fakeHaunted);

    const res = await request(app).get('/api/haunted/');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal(fakeHaunted);
  });

  it('should get 5 haunted places from client_stub', async () => {
    const fakeStubData = [{ name: 'a' }, { name: 'b' },
      { name: 'c' }, { name: 'd' }, { name: 'e' }];
    const toArrayStub = sinon.stub().resolves(fakeStubData);
    collectionFindStub.returns({ limit: () => ({ toArray: toArrayStub }) });

    const res = await request(app).get('/api/haunted/client_stub');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal(fakeStubData);
  });

  it('should return 500 if db.readAll fails', async () => {
    readAllStub.rejects(new Error('DB error'));
    const res = await request(app).get('/api/haunted/');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.include('Error getting Haunted Places');
  });
});
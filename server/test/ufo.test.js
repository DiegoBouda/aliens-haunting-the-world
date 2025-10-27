/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import sinon from 'sinon';
import app from '../app.js';
import { db } from '../db/db.js';

let stubReadAll;

describe('UFO Router', () => {
  before(() => {
    sinon.stub(db, 'connect').resolves();
    
    stubReadAll = sinon.stub(db, 'readAll');

    stubReadAll.resolves([
      { name: 'a', location: 'Area 51' },
      { name: 'b', location: 'Roswell' }
    ]);
  });

  it('should get all UFOs', async () => {
    const res = await request(app).get('/api/ufo/');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal([
      { name: 'a', location: 'Area 51' },
      { name: 'b', location: 'Roswell' }
    ]);
  });

  it('should return 500 if db.readAll fails', async () => {
    stubReadAll.rejects(new Error('DB error'));

    const res = await request(app).get('/api/ufo/');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.include('Error getting UFOs');

    stubReadAll.resolves([
      { name: 'a', location: 'Area 51' },
      { name: 'b', location: 'Roswell' }
    ]);
  });

  after(() => {
    stubReadAll.restore();
    sinon.restore();
  });
});
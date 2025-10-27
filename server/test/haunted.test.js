/* eslint-env mocha */
/* eslint-disable no-undef */
import request from 'supertest';
import { expect } from 'chai';
import sinon from 'sinon';
import app from '../app.js';
import { db } from '../db/db.js';

let stubReadAll;
let stubFindLimited;

describe('Haunted Router', () => {
  before(() => {
    sinon.stub(db, 'connect').resolves();
  
    stubReadAll = sinon.stub(db, 'readAll');
    stubFindLimited = sinon.stub(db, 'findLimited');

    stubReadAll.resolves([{ name: 'Place 1' }, { name: 'Place 2' }]);
    stubFindLimited.resolves([
      { name: 'a' }, { name: 'b' }, { name: 'c' }, { name: 'd' }, { name: 'e' }
    ]);
  });

  it('should get all haunted places', async () => {
    const res = await request(app).get('/api/haunted/');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal([{ name: 'Place 1' }, { name: 'Place 2' }]);
  });

  it('should get 5 haunted places from client_stub', async () => {
    const res = await request(app).get('/api/haunted/client_stub');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal([
      { name: 'a' }, { name: 'b' }, { name: 'c' }, { name: 'd' }, { name: 'e' }
    ]);
  });

  it('should return 500 if db.readAll fails', async () => {
    stubReadAll.rejects(new Error('DB error'));

    const res = await request(app).get('/api/haunted/');
    expect(res.status).to.equal(500);
    expect(res.body.error).to.include('Error getting Haunted Places');

    stubReadAll.resolves([{ name: 'Place 1' }, { name: 'Place 2' }]);
  });

  after(() => {
    stubReadAll.restore();
    stubFindLimited.restore();
    sinon.restore();
  });
});
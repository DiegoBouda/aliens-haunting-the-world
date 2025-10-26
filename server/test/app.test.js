/* eslint-env mocha */
/* eslint-disable no-undef */
import app from '../api.mjs';
import request from 'supertest';
import * as chai from 'chai';
const expect = chai.expect;

describe('App basic routes:', () => {
  it('should respond to the root route', async () => {
    const response = await request(app).get(`/`);
    expect(response.status).to.equal(200);
    expect(response.text).to.include('Hello from the backend server!');
  });

  it('should respond to a non-existing route with 404', async () => {
    const response = await request(app).get(`/nonexistingroute`);
    expect(response.status).to.equal(404);
  });
});

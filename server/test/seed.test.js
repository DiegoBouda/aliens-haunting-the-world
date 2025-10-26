/* eslint-env mocha */
/* eslint-disable no-undef */
import sinon from 'sinon';
import { MongoClient } from 'mongodb';
import { cleanHaunted, cleanUfo } from '../utils/seed.mjs';
import * as chai from 'chai';
import chaiAsPromised from 'chai-as-promised';

chai.use(chaiAsPromised);
const expect = chai.expect;

describe('Seeding code', () => {

  // eslint-disable-next-line no-unused-vars
  let clientStub;
  
  beforeEach(() => {
    clientStub = sinon.stub(MongoClient.prototype, 'connect').resolves();
    sinon.stub(MongoClient.prototype, 'close').resolves();
  });

  afterEach(() => {
    sinon.restore();
  });

  it('cleanHaunted filters and converts correctly', () => {
    const input = [
      { city: 'A', state: 'X', latitude: '12', longitude: '-70',
        country: 'United States', description: 'desc' },
      { city: 'B', state: 'Y', latitude: '10', longitude: '-60',
        country: 'Canada', description: 'desc' }
    ];
    const result = cleanHaunted(input);
    expect(result).to.have.lengthOf(1);
    expect(result[0].location.coordinates).to.deep.equal([-70, 12]);
  });

  it('cleanUfo filters and converts correctly', () => {
    const input = [
      { datetime: '1/1/2020', city: 'C', state: 'Z', latitude: '34', longitude: '-118',
        country: 'US', shape: 'circle', comments: 'wow', 'duration (seconds)': '30' },
      { datetime: '1/2/2020', city: 'D', state: 'W', latitude: '12', longitude: '-80',
        country: 'UK', shape: 'triangle', comments: 'hi', 'duration (seconds)': '10' }
    ];
    const result = cleanUfo(input);
    expect(result).to.have.lengthOf(1);
    expect(result[0].location.coordinates).to.deep.equal([-118, 34]);
  });
});
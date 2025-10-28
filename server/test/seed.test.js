/* eslint-disable no-unused-vars */
/* eslint-env mocha */
/* eslint-disable no-undef */
import sinon from 'sinon';
import { MongoClient } from 'mongodb';
import { cleanHaunted, cleanUfo, loadCSV, parseLine } from '../utils/seed.mjs';
import * as chai from 'chai';
import chaiAsPromised from 'chai-as-promised';
import * as fs from 'fs/promises';
import path from 'path';
import os from 'os';


chai.use(chaiAsPromised);
const expect = chai.expect;

describe('Seeding code', () => {

  let clientStub;
  
  before(() => {
    clientStub = sinon.stub(MongoClient.prototype, 'connect').resolves();
    sinon.stub(MongoClient.prototype, 'close').resolves();
  });

  after(() => {
    sinon.restore();
  });

  it('cleanHaunted filters and converts correctly', () => {
    const input = [
      { city: 'a', state: 'b', latitude: '12', longitude: '-70',
        country: 'United States', description: 'desc' },
      { city: 'c', state: 'd', latitude: '10', longitude: '-60',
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


  it('should parse CSV correctly', async () => {
    const csvFileContent = `name,age,city
  John,25,New York
  Jane,30,Los Angeles
  `;

    const tmpFilePath = path.join(os.tmpdir(), 'test.csv');
    await fs.writeFile(tmpFilePath, csvFileContent);

    const result = await loadCSV(tmpFilePath);
    expect(result).to.deep.equal([
      { name: 'John', age: '25', city: 'New York' },
      { name: 'Jane', age: '30', city: 'Los Angeles' }
    ]);

    await fs.unlink(tmpFilePath);
  });

  it('parses a simple CSV line correctly', () => {
    const line = 'John,25,New York';
    const result = parseLine(line);
    expect(result).to.deep.equal(['John', '25', 'New York']);
  });
});
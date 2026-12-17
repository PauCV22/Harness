import assert from 'node:assert/strict';
import test from 'node:test';
import { connect } from './http.mjs';
import { PortfolioService } from '../src/application/portfolio-service.mjs';

test('el catálogo devuelve los casos y activos admitidos', async t => {
  const cases = [{ id: 'test', assets: [{ id: 'test-stock', instrument: 'Acción de prueba' }] }];
  const service = new PortfolioService({ catalog: { list: async () => cases } });
  const base = await connect(t, service);
  const response = await fetch(`${base}/api/v1/cases`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), cases);
});

test('el fallo del catálogo devuelve 503', async t => {
  const service = new PortfolioService({
    catalog: { list: async () => { throw new Error('Catálogo indisponible'); } },
  });
  const base = await connect(t, service);
  const response = await fetch(`${base}/api/v1/cases`);
  assert.equal(response.status, 503);
});

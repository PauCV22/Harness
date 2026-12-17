import assert from 'node:assert/strict';
import test from 'node:test';
import { PortfolioService } from '../src/application/portfolio-service.mjs';
import { localCatalog } from '../src/infrastructure/local-catalog.mjs';
import { connect } from './http.mjs';

const portfolio = {
  caseId: 'demo-eur',
  cash: '25.50',
  positions: [{ assetId: 'demo-crypto', quantity: '0.0000000000000123456789' }],
};

function setup() {
  let saved;
  let writes = 0;
  const repository = {
    async read() { return saved; },
    async create(input) {
      writes++;
      if (saved) return null;
      saved = { id: 'local', ...input };
      return saved;
    },
  };
  return {
    service: new PortfolioService({ catalog: localCatalog, repository }),
    writes: () => writes,
  };
}

function post(base, input, headers = {}) {
  return fetch(`${base}/api/v1/portfolio`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(input),
  });
}

test('valida importes, cantidades, caso y activos antes de escribir', async t => {
  const { service, writes } = setup();
  const base = await connect(t, service);
  const position = portfolio.positions[0];
  const invalid = [
    { cash: '-1' }, { cash: '1.001' }, { cash: 10 },
    { caseId: 'unknown' },
    { positions: [position, position] },
    { positions: [{ ...position, assetId: 'unknown' }] },
    ...['0', '-1', 1, '1e-2'].map(quantity => ({
      positions: [{ ...position, quantity }],
    })),
  ];
  for (const change of invalid) {
    const response = await post(base, { ...portfolio, ...change });
    assert.equal(response.status, 422, JSON.stringify(change));
    assert.equal(typeof (await response.json()).error, 'string');
  }
  assert.equal(writes(), 0);
});

test('acepta efectivo cero sin posiciones', async t => {
  const { service } = setup();
  const base = await connect(t, service);
  const input = { ...portfolio, cash: '0', positions: [] };
  const response = await post(base, input);
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { id: 'local', ...input });
});

test('consulta, registra y conserva una única cartera con precisión decimal', async t => {
  const { service } = setup();
  const base = await connect(t, service);
  assert.equal((await fetch(`${base}/api/v1/portfolio`)).status, 404);
  const created = await post(base, portfolio);
  assert.equal(created.status, 201);
  assert.deepEqual(await created.json(), { id: 'local', ...portfolio });
  const duplicate = await post(base, { ...portfolio, cash: '1' });
  assert.equal(duplicate.status, 409);
  const recovered = await fetch(`${base}/api/v1/portfolio`);
  assert.equal(recovered.status, 200);
  assert.deepEqual(await recovered.json(), { id: 'local', ...portfolio });
});

test('rechaza escrituras de otro origen', async t => {
  const { service, writes } = setup();
  const base = await connect(t, service);
  assert.equal((await post(base, portfolio, { Origin: 'https://example.com' })).status, 403);
  assert.equal(writes(), 0);
});

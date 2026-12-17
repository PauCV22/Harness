import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { PortfolioService } from '../src/application/portfolio-service.mjs';
import { localCatalog } from '../src/infrastructure/local-catalog.mjs';
import { connect } from './http.mjs';
import { openRepository } from '../src/infrastructure/prisma-portfolio.mjs';

const portfolio = {
  caseId: 'demo-eur',
  cash: '25.50',
  positions: [{ assetId: 'demo-crypto', quantity: '0.0000000000000123456789' }],
};

async function database(t) {
  const directory = await mkdtemp(join(tmpdir(), 'portfolio-db-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const url = `file:${join(directory, 'portfolio.db')}`;
  execFileSync(process.execPath, ['node_modules/prisma/build/index.js', 'migrate', 'deploy'], {
    env: { ...process.env, DATABASE_URL: url, RUST_LOG: 'debug' },
  });
  return url;
}

test('reabre la cartera con los decimales originales', async t => {
  const url = await database(t);
  const first = openRepository(url);
  const created = await first.create(portfolio);
  await first.close();
  const second = openRepository(url);
  t.after(() => second.close());
  assert.deepEqual(await second.read(), created);
  assert.deepEqual(created, { id: 'local', ...portfolio });
});

test('dos altas concurrentes producen una única cartera', async t => {
  const url = await database(t);
  const first = openRepository(url);
  const second = openRepository(url);
  t.after(async () => { await first.close(); await second.close(); });
  const result = await Promise.all([
    first.create(portfolio),
    second.create({ ...portfolio, cash: '400.01' }),
  ]);
  assert.equal(result.filter(Boolean).length, 1);
  assert.deepEqual(await first.read(), result.find(Boolean));
});

test('el fallo de una posición revierte el alta completa', async t => {
  const repository = openRepository(await database(t));
  t.after(() => repository.close());
  await assert.rejects(repository.create({
    ...portfolio,
    positions: [...portfolio.positions, ...portfolio.positions],
  }));
  assert.equal(await repository.read(), null);
  assert.ok(await repository.create(portfolio));
});

test('la API da de alta y recupera una cartera respaldada por SQLite', async t => {
  const repository = openRepository(await database(t));
  t.after(() => repository.close());
  const base = await connect(t, new PortfolioService({ catalog: localCatalog, repository }));
  const endpoint = `${base}/api/v1/portfolio`;
  const created = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(portfolio),
  });
  assert.equal(created.status, 201);
  const recovered = await fetch(endpoint);
  assert.equal(recovered.status, 200);
  assert.deepEqual(await recovered.json(), await created.json());
});

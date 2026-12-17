import assert from 'node:assert/strict';
import test from 'node:test';
import { connect } from './http.mjs';

test('la página local sirve el formulario y sus recursos desde el mismo origen', async t => {
  const base = await connect(t, {});
  const page = await fetch(base);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /<form id="portfolio-form"/);
  assert.match(html, /<select id="portfolio-case"/);
  assert.match(html, /<output id="saved-cash"/);
  for (const resource of ['portfolio.css', 'portfolio.mjs']) {
    assert.equal((await fetch(`${base}/${resource}`)).status, 200);
  }
});

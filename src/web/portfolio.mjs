const form = document.querySelector('#portfolio-form');
const caseSelect = document.querySelector('#portfolio-case');
const cash = document.querySelector('#cash');
const assets = document.querySelector('#assets');
const status = document.querySelector('#status');
const summary = document.querySelector('#saved-portfolio');
const saveButton = form.querySelector('button');
let cases = [];

function selectedAssets() {
  return cases.find(item => item.id === caseSelect.value)?.assets ?? [];
}

function showAssets() {
  assets.replaceChildren();
  for (const asset of selectedAssets()) {
    const label = document.createElement('label');
    label.htmlFor = `asset-${asset.id}`;
    label.textContent = asset.instrument;
    const input = document.createElement('input');
    input.id = label.htmlFor;
    input.inputMode = 'decimal';
    input.dataset.assetId = asset.id;
    assets.append(label, input);
  }
}

async function loadCases() {
  const response = await fetch('/api/v1/cases');
  if (!response.ok) throw new Error('El catálogo no está disponible.');
  cases = await response.json();
  return cases;
}

function showPortfolio(portfolio) {
  form.hidden = true;
  summary.hidden = false;
  document.querySelector('#saved-cash').textContent = `${portfolio.cash} €`;
  const list = document.querySelector('#saved-positions');
  list.replaceChildren();
  const names = new Map(cases.flatMap(item => item.assets.map(asset => [asset.id, asset.instrument])));
  for (const { assetId, quantity } of portfolio.positions) {
    const item = document.createElement('li');
    item.textContent = `${names.get(assetId) ?? assetId} · ${quantity}`;
    list.append(item);
  }
  if (!portfolio.positions.length) {
    const item = document.createElement('li');
    item.textContent = 'Sin posiciones.';
    list.append(item);
  }
}

async function start() {
  const response = await fetch('/api/v1/portfolio');
  if (response.ok) {
    const portfolio = await response.json();
    showPortfolio(portfolio);
    status.textContent = '';
    try {
      await loadCases();
      showPortfolio(portfolio);
    } catch (error) {
      status.textContent = error.message;
    }
    return;
  }
  if (response.status !== 404) throw new Error('La cartera no está disponible ahora.');

  await loadCases();
  for (const item of cases) caseSelect.add(new Option(item.name, item.id));
  if (!cases.length) throw new Error('No hay casos de prueba disponibles.');
  showAssets();
  form.hidden = false;
  status.textContent = '';
}

caseSelect.addEventListener('change', showAssets);
form.addEventListener('submit', async event => {
  event.preventDefault();
  saveButton.disabled = true;
  status.textContent = 'Guardando la cartera…';
  const decimal = value => value.trim().replace(',', '.');
  const positions = Array.from(assets.querySelectorAll('input'))
    .filter(input => input.value.trim() !== '')
    .map(input => ({ assetId: input.dataset.assetId, quantity: decimal(input.value) }));

  try {
    const response = await fetch('/api/v1/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ caseId: caseSelect.value, cash: decimal(cash.value), positions }),
    });
    const data = await response.json();
    if (!response.ok) {
      status.textContent = data.error;
      return;
    }
    showPortfolio(data);
    status.textContent = 'Cartera guardada.';
  } catch {
    status.textContent = 'No se ha podido confirmar el alta. Vuelve a abrir la página para consultar la cartera.';
  } finally {
    saveButton.disabled = false;
  }
});

start().catch(error => {
  status.textContent = error instanceof TypeError ? 'No se ha podido conectar con la aplicación.' : error.message;
});

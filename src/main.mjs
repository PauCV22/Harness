import { once } from 'node:events';
import { createApp } from './api/app.mjs';
import { PortfolioService } from './application/portfolio-service.mjs';
import { localCatalog } from './infrastructure/local-catalog.mjs';
import { openRepository } from './infrastructure/prisma-portfolio.mjs';

const url = process.env.DATABASE_URL;
const port = Number(process.env.PORT ?? '3000');

if (!url?.startsWith('file:')) throw new Error('Configura DATABASE_URL con un archivo SQLite local.');
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Configura un puerto local válido.');

const repository = openRepository(url);
const service = new PortfolioService({ catalog: localCatalog, repository });
const server = createApp(service).listen(port, '127.0.0.1');

try {
  await once(server, 'listening');
} catch (error) {
  await repository.close();
  throw error;
}

console.log(`Cartera de prueba disponible en http://127.0.0.1:${port}`);

async function close() {
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  await repository.close();
}

process.once('SIGINT', close);
process.once('SIGTERM', close);

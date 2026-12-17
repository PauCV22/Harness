import { once } from 'node:events';
import { createApp } from '../src/api/app.mjs';

export async function connect(t, service) {
  const server = createApp(service).listen(0, '127.0.0.1');
  t.after(() => new Promise(resolve => server.close(resolve)));
  await once(server, 'listening');
  return `http://127.0.0.1:${server.address().port}`;
}


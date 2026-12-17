import { fileURLToPath } from 'node:url';
import express from 'express';

export function createApp(service) {
  const app = express();
  app.disable('x-powered-by');
  app.use((request, response, next) => {
    const host = request.get('host');
    if (!/^(?:127\.0\.0\.1|localhost)(?::\d+)?$/.test(host ?? '')) {
      return response.status(403).json({ error: 'La aplicación solo admite acceso local.' });
    }
    const origin = request.get('origin');
    if (request.method === 'POST' && origin && origin !== `http://${host}`) {
      return response.status(403).json({ error: 'El origen de la solicitud no está permitido.' });
    }
    next();
  });

  app.get('/api/v1/cases', async (_request, response) => {
    try {
      response.json(await service.listCases());
    } catch {
      response.status(503).json({ error: 'El catálogo no está disponible.' });
    }
  });

  app.get('/api/v1/portfolio', async (_request, response) => {
    const portfolio = await service.readPortfolio();
    if (!portfolio) return response.status(404).json({ error: 'Aún no hay una cartera.' });
    response.json(portfolio);
  });

  app.post('/api/v1/portfolio', express.json(), async (request, response) => {
    const { status, body } = await service.createPortfolio(request.body);
    response.status(status).json(body);
  });

  app.use(express.static(fileURLToPath(new URL('../web/', import.meta.url))));

  app.use((error, _request, response, _next) => {
    if (error.type === 'entity.parse.failed') {
      return response.status(422).json({ error: 'La solicitud debe contener JSON válido.' });
    }
    if (error.type === 'entity.too.large') {
      return response.status(413).json({ error: 'La solicitud supera el tamaño permitido.' });
    }
    response.status(503).json({ error: 'La cartera no está disponible ahora.' });
  });

  return app;
}

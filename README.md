# multiagente-finanzas

Panel de inversión que coordina agentes para analizar los mercados y hacer seguimiento de la cartera.

Este repositorio contiene el harness de desarrollo de `multiagente-finanzas`. El flujo de trabajo se describe en [AGENTS.md](AGENTS.md) y el contexto del proyecto se recoge en [la configuración de OpenSpec](openspec/config.yaml).

## Cartera de prueba local

Con Node.js 24, prepara la aplicación con `npm ci`. Indica la ruta absoluta de un archivo SQLite local y usa la misma ruta en cada arranque para recuperar la cartera.

```sh
export DATABASE_URL="file:$PWD/portfolio.db"
npm run db:setup
npm start
```

Abre `http://127.0.0.1:3000` y registra una cartera a partir del caso ficticio. Para comprobar la persistencia, cierra el proceso, vuelve a ejecutar `npm start` y abre la misma dirección. La interfaz admite punto o coma como separador decimal.

Ejecuta `npm test` después de generar el cliente Prisma y `npm run check` para comprobar el arnés del repositorio.

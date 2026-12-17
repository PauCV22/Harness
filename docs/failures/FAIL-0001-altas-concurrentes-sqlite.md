# FAIL-0001 · Dos altas concurrentes podían agotar el tiempo de espera de SQLite

- Fecha de detección 2026-12-17.
- Cambio `modelo-finanzas-base`.

## Síntoma

Dos conexiones que intentaban dar de alta una cartera simultáneamente provocaban un error de tiempo de espera de Prisma en una de las operaciones.

## Causa raíz

El controlador síncrono de SQLite esperaba a que se liberase el bloqueo. Durante esa espera, el bucle de Node.js quedaba bloqueado y la primera conexión no podía terminar su transacción.

## Corrección

El adaptador evita la espera síncrona y reintenta de forma acotada los errores de tiempo de espera. Cada reintento deja avanzar el bucle de Node.js. La clave primaria de la cartera hace cumplir la unicidad.

## Prevención

`test/persistence.test.mjs` abre dos conexiones al mismo archivo SQLite, lanza las altas simultáneamente y comprueba que las dos operaciones terminan y solo se conserva una cartera.

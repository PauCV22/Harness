# Proposal

## Why

El inversor necesita registrar una cartera de prueba con sus posiciones y el efectivo declarado y recuperarla al volver a abrir la aplicación. Este recorrido permite comprobar que puede preparar y retomar una prueba individual antes de incorporar la valoración.

## What Changes

- Avanza S-01 (issue #3), subissue #9, con el alta, la consulta y la persistencia de RF-01. Cubre S-01-G1.
- La interfaz local permite seleccionar activos de un catálogo ficticio, declarar efectivo en euros y recuperar la cartera tras reiniciar. El acceso es individual y sin cuenta.

## Capabilities

### New Capabilities

- `local-portfolio` cubre el catálogo local que alimenta el alta y la creación y recuperación de una única cartera de prueba.

### Modified Capabilities

## Impact

| Endpoint añadido | Resultado |
|---|---|
| `GET /api/v1/cases` | Consulta el catálogo ficticio habilitado y sus activos admitidos. |
| `POST /api/v1/portfolio` | Registra la cartera de prueba. |
| `GET /api/v1/portfolio` | Recupera el saldo y las posiciones vigentes. |

Se introduce la aplicación local por capas y su persistencia inicial.

## Out of scope

- El catálogo histórico definitivo, las fuentes y sus permisos (Q-03), las revisiones y la valoración corresponden a `value-historical-portfolio` (subissue #10).
- La modificación y la corrección por `PUT`, los movimientos, las comparaciones, los análisis, los planes y el borrado se entregan en cambios posteriores.

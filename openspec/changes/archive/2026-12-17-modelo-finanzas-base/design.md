# Design

## Context

El repositorio contiene el arnés de validación y usa Node.js 24 y módulos ESM. Este cambio introduce la primera aplicación y la primera migración. El contrato de alta y consulta procede de RF-01 y el catálogo ficticio ha sido autorizado para este cambio.

## Goals / Non-Goals

**Goals**

- Probar el recorrido de alta y recuperación a través de la interfaz y la API, con persistencia local.
- Mantener la validación en el dominio y el almacenamiento y el catálogo detrás de puertos.

**Non-Goals**

- Incorporar fuentes históricas, cálculos de valoración o una base de datos compartida.

## Decisions

| Id | Decisión y motivo | Alternativa descartada | Riesgo |
|---|---|---|---|
| D-28 | Servir HTML, CSS y JavaScript desde Express, en la interfaz de bucle local. La interfaz y la API comparten origen y proceso para una prueba individual sin cuenta. | Un servidor de interfaz independiente. | Una configuración de escucha incorrecta expondría la cartera fuera del equipo. Verificar la dirección de escucha y restringir las solicitudes de escritura al origen local previsto. |
| D-31 | Usar un catálogo estático de casos ficticios versionado y accesible por un puerto del dominio. Identificar activos con claves estables dentro del catálogo para probar el alta sin fuentes externas. | Depender del catálogo histórico definitivo para habilitar el alta. | Un cambio posterior de catálogo podría dejar posiciones sin etiqueta. Mantener la identidad de las posiciones guardadas al ampliar el catálogo. |
| D-32 | Guardar la cartera y sus posiciones de forma atómica en SQLite mediante Prisma. La cartera usa una clave primaria fija y cada posición tiene una clave única por cartera y activo. La base de datos hace cumplir la unicidad ante altas simultáneas. | Persistir en memoria o comprobar la unicidad solo con una lectura previa. | Si falla la escritura o dos altas compiten, la operación debe terminar sin posiciones huérfanas ni duplicados. |
| D-33 | Validar decimales en el dominio y transportar y persistir su representación textual para conservar la precisión de las cantidades fraccionarias. | Convertir importes y cantidades a números binarios de coma flotante. | El texto exige validación explícita. Los cambios futuros que hagan cálculos deberán convertir con aritmética decimal. |
| D-34 | Fijar las dependencias directas de la tabla y conservar el lockfile. Usar `node:test` y los recursos nativos del navegador para las pruebas de dominio y la interfaz. | Añadir un framework de interfaz o un segundo ejecutor de pruebas para el recorrido inicial. | La prueba del navegador tras reinicio requiere ejecución manual en este cambio. |

| Dependencia exacta | Función y alternativa descartada | Mantenimiento y licencia |
|---|---|---|
| [`express@5.2.1`](https://github.com/expressjs/express/releases/tag/v5.2.1) | Rutas REST y archivos estáticos del mismo origen. Usar HTTP nativo duplicaría el enrutado y el tratamiento de peticiones. | Proyecto Express, rama 5, MIT. |
| [`prisma@7.8.0`](https://github.com/prisma/prisma/releases/tag/7.8.0) | Herramienta de desarrollo para generar el cliente y las migraciones. SQL mantenido manualmente quedaría fuera del flujo de migraciones acordado. | Prisma ORM, rama 7, Apache-2.0. |
| [`@prisma/client@7.8.0`](https://secure.software/npm/packages/%40prisma/client/issues/7.8.0) | Cliente de ejecución de los repositorios Prisma, alineado con la versión de la CLI. Consultar mediante SQL directo duplicaría la persistencia. | Prisma ORM, rama 7, Apache-2.0. |
| [`@prisma/adapter-better-sqlite3@7.8.0`](https://www.npmjs.com/package/%40prisma%2Fadapter-better-sqlite3) | Adaptador oficial para conectar Prisma 7 con el archivo SQLite local. Un adaptador para una base remota requeriría otro servicio. | Prisma ORM, rama 7, Apache-2.0. |

```mermaid
sequenceDiagram
    participant UI as Interfaz local
    participant API as API Express
    participant A as Servicio de aplicación
    participant D as Dominio
    participant P as Adaptador Prisma
    UI->>API: POST /api/v1/portfolio
    API->>A: Solicitar alta
    A->>D: Validar cartera con activos admitidos
    A->>P: Crear cartera y posiciones
    P-->>A: Cartera registrada o conflicto
    A-->>API: Resultado
    API-->>UI: 201 o error de contrato
    Note over UI,P: Reinicio de la aplicación
    UI->>API: GET /api/v1/portfolio
    API->>A: Consultar cartera
    A->>P: Leer cartera y posiciones
    P-->>A: Cartera y posiciones
    A-->>API: Cartera recuperada
    API-->>UI: 200 con saldo y posiciones
```

## Test Seams

| Punto | Observación |
|---|---|
| Dominio | Acepta decimales válidos, conserva fracciones y rechaza valores inválidos, activos ajenos al caso y posiciones duplicadas. |
| Aplicación | Sustituir puertos con dobles para comprobar catálogo disponible o indisponible, alta válida, rechazo sin escritura y consulta de cartera presente o ausente. |
| Adaptador Prisma | Usar un archivo temporal migrado. Comprobar escritura atómica, altas concurrentes y lectura desde una conexión nueva con el saldo y las cantidades originales. |
| Endpoint | Ejecutar las tres rutas sobre bucle local y verificar estados y cuerpos con datos fijos y fallos controlados. |
| Interfaz | Registrar la cartera desde el navegador y recuperarla después de detener y arrancar la aplicación, según S-01-G1. |

## Risks / Trade-offs

- Si el entorno carece de un binario del controlador SQLite compatible, comprobar instalación, generación y migración con Node.js 24 antes de cerrar el arranque.
- Un catálogo ficticio aporta evidencia de RF-01 y S-01-G1. La comprobación de permisos de fuentes históricas corresponde al subissue #10.

## Migration Plan

Crear `prisma/schema.prisma` para SQLite con `Portfolio` (identificador fijo, identificador de caso y saldo decimal en texto) y `Position` (relación con la cartera, identificador de activo y cantidad decimal en texto). Generar la migración inicial con `prisma migrate dev --name init_local_portfolio` y comprobar que `prisma migrate deploy` la aplica a un archivo nuevo. El archivo de datos se mantiene fuera de los archivos versionados. La puesta en marcha y las pruebas reciben la ubicación de la base mediante el entorno del proceso. Después de crear datos, conservar el archivo al revertir la versión de la aplicación.

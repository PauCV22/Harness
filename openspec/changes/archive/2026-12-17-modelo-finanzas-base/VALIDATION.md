# Validación de `modelo-finanzas-base`

## 1. Qué se ejecutó

- Rama `feat/modelo-finanzas-base`, árbol de trabajo sobre `1260ca2` con los cambios locales de implementación.
- Equipo local con macOS, Node.js 24.24.0, Microsoft Edge con perfil temporal y SQLite en un directorio temporal. Se usaron exclusivamente activos ficticios.
- Comprobaciones ejecutadas por Codex el 2026-12-17. Firma pendiente.

## 2. Criterios de aceptación recorridos

### `local-portfolio`

| Requisito | Escenario | Resultado | Evidencia |
|---|---|---|---|
| Consulta del catálogo de activos admitidos | Catálogo disponible | Pasa | La prueba HTTP obtuvo `200` y los activos esperados. Edge mostró el caso de prueba y permitió introducir las posiciones. |
| Consulta del catálogo de activos admitidos | Catálogo indisponible | Pasa | La prueba HTTP obtuvo `503`. Con un fallo controlado del catálogo, Edge mostró «El catálogo no está disponible.» y ocultó el formulario. |
| Alta de una única cartera de prueba | Alta con posiciones admitidas | Pasa | Las pruebas obtuvieron `201` con una fracción conservada en texto. Edge registró 125,40 €, 2 participaciones de ETF y 0,00456789 unidades de criptoactivo. |
| Alta de una única cartera de prueba | Cartera vacía | Pasa (solo tests) | La prueba HTTP obtuvo `201`, efectivo cero y una lista vacía. El recorrido en Edge usó una cartera con posiciones. |
| Alta de una única cartera de prueba | Datos de alta inválidos | Pasa (solo tests) | La prueba HTTP obtuvo `422` en los casos inválidos y observó cero escrituras en el repositorio de prueba. El recorrido en Edge usó datos válidos. |
| Alta de una única cartera de prueba | Segunda alta | Pasa | La prueba HTTP y una petición desde Edge con la cartera ya guardada obtuvieron `409`. La prueba HTTP confirmó que la cartera original seguía disponible. |
| Recuperación de la cartera de prueba | Recuperación tras reiniciar | Pasa | La prueba de persistencia reabrió el archivo desde otra conexión. En Edge los valores observados antes y después de terminar y relanzar el servidor fueron idénticos. |
| Recuperación de la cartera de prueba | Consulta antes del alta | Pasa | La prueba HTTP obtuvo `404`. Edge ofreció el formulario al abrir la aplicación con una base recién migrada. |

## 3. Gate del slice

| Id | Comprobación | Resultado | Evidencia |
|---|---|---|---|
| S-01-G1 | Registrar la cartera y recuperarla tras reiniciar | Pasa | Se recuperaron los 125,40 € declarados y ambas posiciones. |
| G-01 | Escenarios por su vía normal | Pasa | Once pruebas de producto y recorrido de alta y consulta en Edge. |
| G-02 | Reproducibilidad y límites aplicables al alta | Pasa | Datos fijos, alta vacía, formatos inválidos y altas simultáneas. |
| G-03 | Datos y fuentes del alcance | Pasa | Casos ficticios versionados en `src/infrastructure/local-catalog.mjs`. Las fuentes históricas corresponden al cambio #10. |
| G-04 | Persistencia con datos existentes | Pasa | Cierre y reinicio del proceso con el mismo archivo SQLite. |
| G-06 | Validación por la persona responsable | Pendiente | Firma pendiente. |

## 4. Hallazgos

- La primera prueba de concurrencia agotó el tiempo de espera. El reintento acotado del adaptador corrigió el bloqueo. [Registro del fallo](../../../docs/failures/FAIL-0001-altas-concurrentes-sqlite.md)
- En este entorno el motor de migraciones 7.8.0 devolvía «Schema engine error» al crear un archivo nuevo con el nivel de registro predeterminado. Con `RUST_LOG=debug` la generación y la aplicación de la migración funcionaron. El comando de preparación y las pruebas usan ese ajuste.

## 5. Pruebas exploratorias

| Pregunta | Resultado |
|---|---|
| ¿Qué ocurre si falla la escritura de una posición durante el alta? | La inserción de una posición duplicada provocó un error de persistencia. La transacción dejó la cartera ausente y pudo registrarse después. |
| ¿Qué ocurre si se intenta escribir desde otro origen? | La prueba HTTP obtuvo `403` y el repositorio de prueba registró cero escrituras. |
| ¿Se admite un archivo de datos con un espacio en el nombre? | Se aplicó la migración a `cartera real.db` y se recuperó la cartera tras reiniciar. |

## 6. Suite completa

| Ejecución | Resultado |
|---|---|
| Línea base | 90 pruebas del arnés en verde antes de aplicar el cambio. |
| Preparación | `prisma migrate dev`, `prisma migrate deploy` y `prisma generate` terminaron correctamente con Node.js 24. |
| Producto | `npm test` con 11 pruebas en verde y 0 fallos. |
| Arnés y especificación | `npm run check` con 90 pruebas del arnés en verde, y `openspec validate modelo-finanzas-base --strict` válido. |
| RED observado | Faltaban los módulos de catálogo y persistencia. Las rutas de cartera y la página inicial devolvían `404` antes de implementarlas. La prueba de concurrencia falló por tiempo de espera antes de la corrección. |
| Auditoría de dependencias | `npm audit` informó de ocho avisos en el conjunto de dependencias, asociados a Prisma y su árbol de dependencias. La consulta en línea con `--omit=dev` también devolvió ocho avisos. |

## 7. Limitaciones conocidas

Los casos de cartera vacía y datos inválidos se comprobaron por HTTP automatizado. La valoración histórica y sus gates S-01-G2 y S-01-G3 quedan para el cambio #10.

## 8. Estado en que queda el entorno

Se detuvieron los procesos de servidor y navegador y se retiró la base de la prueba de navegador junto con su perfil temporal. La implementación y sus artefactos quedan en el árbol de trabajo local. GitHub rechazó por falta de autenticación la actualización del subissue #9.

## 9. Firma

Solo una persona rellena esta sección. Al firmar, responde de la evidencia de este registro.

- Firmado por: Pau Cortinas Vidal
- Fecha: 2026-12-17
- [x] Confirmo que he revisado la evidencia y que el comportamiento es correcto.

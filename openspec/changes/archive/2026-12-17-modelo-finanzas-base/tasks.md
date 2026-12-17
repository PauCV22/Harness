# Tasks

## 1. Consulta del catálogo de casos

- [x] 1.1 RED · Escribir pruebas con casos fijos para el catálogo disponible y el fallo controlado. Comprobar que la ruta responde con `200` y los activos admitidos, o con `503`; observar el fallo inicial.
- [x] 1.2 GREEN · Fijar Express y conectar el adaptador del catálogo ficticio con el servicio de aplicación y la ruta. Verificar los dos estados con las pruebas de 1.1.
- [x] 1.3 REFACTOR · Revisar el límite entre el catálogo y la API. Ejecutar de nuevo las pruebas de 1.1 y comprobar el pin con `npm run check:deps`.

## 2. Registro y consulta de la cartera

- [x] 2.1 RED · Probar saldo y cantidades decimales en texto, fracciones de criptoactivo, efectivo inválido, cantidades inválidas, caso desconocido y activos repetidos o ajenos al caso. Verificar que la validación inválida no invoca la escritura.
- [x] 2.2 RED · Probar con un repositorio controlado el alta válida, el error de alta duplicada y la consulta presente o ausente. Comprobar en la API `201`, `409`, `422`, `200` y `404` y los cuerpos correspondientes.
- [x] 2.3 GREEN · Implementar la validación de dominio, los casos de uso y las dos rutas de cartera. Ejecutar las pruebas de 2.1 y 2.2.
- [x] 2.4 REFACTOR · Revisar la traducción de errores y la independencia del dominio. Repetir las pruebas de dominio, aplicación y API.

## 3. Persistencia tras reiniciar

- [x] 3.1 RED · Añadir pruebas sobre un archivo temporal para apertura posterior, alta concurrente y fallo durante la escritura. Comprobar que se conserva el saldo con su precisión, existe una sola cartera y no quedan escrituras parciales.
- [x] 3.2 GREEN · Fijar las dependencias de Prisma y generar la migración inicial con `prisma migrate dev`. Comprobar que `prisma migrate deploy` aplica la migración a una base nueva.
- [x] 3.3 GREEN · Implementar el adaptador de persistencia y conectarlo a los casos de uso. Verificar las pruebas de 3.1 y probar alta y consulta por HTTP contra la base temporal.
- [x] 3.4 REFACTOR · Revisar el cierre de conexiones y la traducción de conflictos. Repetir las pruebas de persistencia y ejecutar `npm run check:deps`.

## 4. Recorrido de interfaz y validación

- [x] 4.1 RED · Preparar el recorrido reproducible de S-01-G1 con datos ficticios fijos. Incluir selección del catálogo, alta, reinicio y recuperación, así como la variante de catálogo indisponible.
- [x] 4.2 GREEN · Servir la interfaz desde el proceso local y conectarla con las tres rutas. Documentar el arranque con un archivo local configurado mediante el entorno y comprobar el recorrido de 4.1.
- [x] 4.3 REFACTOR · Revisar que la interfaz muestra las respuestas de la API y conserva las cantidades en texto. Repetir las pruebas automatizadas y ejecutar `npm run check`.
- [x] 4.4 [MANUAL] Comprobar S-01-G1 en el navegador con un reinicio real. Guardar evidencia del saldo y las posiciones antes y después y del resultado al intentar una segunda alta.
- [x] 4.5 Redactar `openspec/changes/modelo-finanzas-base/VALIDATION.md` a partir de `docs/templates/VALIDATION.md`. Comprobar que las secciones 1–8 reflejan únicamente lo ejecutado y que la sección 9 queda vacía.
- [x] [MANUAL] Validación registrada en VALIDATION.md y firmada por la persona responsable

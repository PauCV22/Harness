# Solución — Multiagente finanzas

| Campo  | Valor                  |
| ------ | ---------------------- |
| Estado | Aprobado               |
| Fecha  | 2026-12-16             |
| PRD    | [01-prd.md](01-prd.md) |

## 1. Resumen de la solución

Una aplicación local permite registrar una cartera ficticia, guardar revisiones comparables y seguir aportaciones realizadas y previstas. El backend calcula las cifras con datos históricos autorizados y entrega al análisis un conjunto de resultados y evidencias fechadas. La interfaz permite examinar los cálculos, las limitaciones y las fuentes de cada explicación. Cada revisión conserva los datos y las referencias con los que se obtuvo.

```mermaid
flowchart LR
    UI["Interfaz local"] --> API["API REST"]
    API --> APP["Casos de uso"]
    APP --> DOM["Reglas y cálculos de dominio"]
    APP --> DB[("Cartera, planes y revisiones")]
    APP --> CASES["Casos históricos autorizados"]
    APP --> ANALYSIS["Análisis de cifras y evidencia"]
    ANALYSIS --> APP
```

La API vive bajo `/api/v1`. El dominio contiene las reglas de posición, valoración y aportaciones. Los casos de uso coordinan la persistencia, las fuentes y el análisis mediante contratos. Los adaptadores de infraestructura resuelven esos accesos. Los controladores traducen solicitudes y respuestas sin acceder directamente a Prisma.

## 2. Requisitos funcionales

| Id | Requisito funcional | Origen (R / D) | Área |
|---|---|---|---|
| RF-01 | Crear, consultar y corregir una única cartera ficticia local con posiciones identificadas por activo admitido y saldo de efectivo declarado. Recuperar la cartera al volver a abrir la aplicación. | R-01, D-03, D-05, D-17, D-20–D-22, D-28, D-29 | UI, API, datos |
| RF-02 | Guardar una revisión con fecha y hora de corte. Valorar en euros con la última cotización disponible hasta el corte e indicar la fuente y el instante de cada precio. | R-02, D-04, D-17, D-18, D-21, D-22, D-24 | UI, API, dominio |
| RF-03 | Mostrar total y pesos de posiciones y efectivo si la valoración está completa. Con precios ausentes, listar los activos afectados y mostrar el subtotal conocido como parcial, sin pesos ni ranking de concentración. | R-02, D-18, D-30 | UI, dominio |
| RF-04 | Comparar una revisión con su predecesora. Mostrar la variación de valor cuando ambos totales estén completos, detallar el efecto de precios, los cambios de posiciones, el saldo de efectivo, los flujos confirmados y las correcciones. La primera revisión fija la referencia. | R-03, D-04, D-19, D-23, D-25, D-29 | UI, API, dominio |
| RF-05 | Mostrar las principales contribuciones al alza y a la baja e identificar la de mayor magnitud absoluta entre las comparables. Hacer visible si hay contribuciones que no se han podido calcular. | R-03, D-19, D-25 | UI, dominio |
| RF-06 | Registrar entradas y retiradas con fecha e importe reales y consultar los totales y el capital neto aportado a la fecha. Una aportación confirmada desde un plan genera un solo movimiento computable. | R-04, D-05, D-08, D-10, D-11, D-29 | UI, API, dominio |
| RF-07 | Crear planes puntuales y recurrentes, distinguir los previstos de los iniciados y mostrar sus aportaciones vencidas sin resolver como pendientes de confirmación. | R-05, D-09, D-10, D-14 | UI, API, dominio |
| RF-08 | Confirmar una aportación con su ejecución real, omitir un vencimiento, pausar o finalizar un plan desde una fecha efectiva y registrar un motivo si se facilita. | R-05, D-10, D-14 | UI, API, dominio |
| RF-09 | Mostrar cuánto se prevé aportar en los próximos doce meses y cómo cambia la previsión al modificar un plan. Si se comparte un motivo, relacionarlo con el objetivo declarado cuando existan datos suficientes. | R-06, D-11, D-14, D-15 | UI, API, dominio |
| RF-10 | Consultar una explicación que distinga hechos, interpretaciones e incertidumbre y vincule las afirmaciones relevantes con evidencias identificables y fechadas. Mostrar discrepancias y causas que no se puedan establecer. | R-07, D-02, D-06, D-18, D-27 | UI, API, análisis |
| RF-11 | Valorar la coherencia de un plan dirigido a un activo con el objetivo y horizonte declarados. Indicar los datos que falten y plantear preguntas de revisión sin prescribir operaciones, activos ni importes. | R-08, D-12, D-13 | UI, API, análisis |
| RF-12 | Mostrar el peso actual y el estimado a precios constantes cuando la base de valoración y los importes previstos sean conocidos. Presentar por separado el efectivo y el dinero pendiente de asignar. | R-08, D-15, D-26, D-30 | UI, API, dominio |
| RF-13 | Borrar la cartera, sus movimientos, planes, revisiones y análisis asociados. Tras completar el borrado, no se puede recuperar el historial desde la aplicación. | R-09, D-20, D-28 | UI, API, datos |
| RF-14 | Ejecutar dos pruebas con carteras ficticias y casos históricos reproducibles, con evidencias suficientes, discrepantes e insuficientes. Conservar resultados anonimizados que permitan evaluar ambos umbrales. | R-10, D-07, D-16, D-18, D-27 | Validación |

## 3. Modelo de datos

| Entidad | Campos y reglas |
|---|---|
| Cartera | Identificador, saldo de efectivo declarado en euros y posiciones vigentes. Admite una sola instancia local. Los activos proceden del catálogo de casos y se identifican sin ambigüedad por instrumento y mercado cuando corresponda. |
| Posición | Activo y cantidad. Una posición por activo en la cartera. La precisión de las cantidades debe contemplar participaciones fraccionarias en criptoactivos. |
| Movimiento de dinero | Tipo de entrada o retirada, fecha efectiva, importe positivo en euros y referencia opcional al vencimiento confirmado. El signo se deriva del tipo. |
| Plan de aportación | Tipo puntual o recurrente, importe, fecha o inicio y frecuencia, fin opcional, activo si procede, objetivo y horizonte si se declaran. Estado previsto, en marcha, pausado o finalizado. Las pausas o finalizaciones incluyen fecha efectiva y motivo opcional. |
| Vencimiento | Plan, fecha programada y estado pendiente, confirmado u omitido cuando se resuelve o requiere confirmación. La confirmación guarda la fecha y el importe reales en el movimiento asociado. Una pausa o finalización modifica el calendario previsto según su fecha efectiva. |
| Revisión | Fecha y hora de corte, posiciones y efectivo observados, cotizaciones utilizadas, ausencias, estado de valoración y referencia de comparación. Conserva los valores observados aunque se corrija posteriormente un dato de origen. |
| Corrección | Dato corregido, valor anterior y nuevo y registro afectado. Se refleja en la siguiente comparación que use el dato corregido. |
| Caso histórico y evidencia | Catálogo de activos, cotizaciones y documentos fechados, identificador de fuente, referencia consultable y constancia de permiso de uso. Se conserva la referencia exacta utilizada en cada revisión. |
| Análisis | Referencia a la revisión o al estado del plan evaluado, observaciones y evidencias, discrepancias y datos insuficientes. El borrado de la cartera abarca sus resultados asociados. |

### Reglas observables

- **Valoración.** El valor de cada posición resulta de su cantidad por el precio de referencia. El total incluye el efectivo declarado. Los pesos relacionan los valores con el total completo y positivo. Una cartera vacía o con total cero carece de pesos calculables.
- **Comparación.** Para cada activo con cantidad anterior y ambas cotizaciones disponibles, la contribución de precio es la cantidad anterior multiplicada por la diferencia entre precios. Esto incluye posiciones que se han cerrado si ambos precios existen. Se muestran aparte las altas, bajas y cambios de cantidad, el cambio de efectivo y las correcciones. Las entradas y retiradas confirmadas se muestran como contexto del intervalo. Sumarlas de nuevo al cambio de saldo duplicaría su efecto potencial. La comparación evita presentar como rentabilidad el cambio total de valor.
- **Confirmación.** Resolver un vencimiento y registrar su movimiento se realiza como una sola operación. Si se reintenta la misma confirmación, se recupera la registrada. Una segunda confirmación con datos distintos requiere corregir el movimiento existente.
- **Previsión.** Se suman los vencimientos futuros del plan vigente dentro de los próximos doce meses. La diferencia se calcula antes y después del cambio con el mismo instante de referencia. Los vencimientos vencidos que aún estén pendientes se muestran por separado.
- **Concentración prevista.** Se parte de una valoración completa y se aplican los importes previstos a precios constantes. Los importes asignados a un activo se reflejan en su valor estimado y los destinos pendientes se presentan por separado. El escenario utiliza el horizonte de doce meses de la previsión y muestra esa fecha de referencia.
- **Análisis.** Las cifras proceden de los cálculos de dominio. Cada interpretación identifica la evidencia que utiliza y explicita sus límites. Una explicación puede quedar pendiente o indisponible mientras la valoración y las fuentes siguen siendo consultables.

## 4. Contratos

Rutas propuestas para la aplicación local. Importes y cantidades se intercambian como decimales en texto. Los cortes y las cotizaciones incluyen hora y zona o desplazamiento horario. Las fechas efectivas sin hora se expresan como fechas de calendario.

| Método y ruta | Resultado principal | Errores relevantes | RF |
|---|---|---|---|
| `GET /api/v1/cases` | `200` con los casos históricos habilitados y sus activos admitidos. | `503` si no se puede consultar el catálogo. | RF-01, RF-14 |
| `POST /api/v1/portfolio` | `201` con la cartera local creada. | `409` si ya existe. `422` si el caso, efectivo o posiciones no son válidos. | RF-01 |
| `GET /api/v1/portfolio` | `200` con saldo y posiciones vigentes. | `404` si no hay cartera. | RF-01 |
| `PUT /api/v1/portfolio` | `200` con saldo y posiciones actualizados. La solicitud distingue una actualización de una corrección. | `404` sin cartera. `422` por valores o activos inválidos. | RF-01, RF-04 |
| `POST /api/v1/portfolio/reviews` | `201` con la revisión y su estado de valoración, incluso cuando sea parcial. | `404` sin cartera. `422` por corte inválido. | RF-02, RF-03, RF-04 |
| `GET /api/v1/portfolio/reviews` | `200` con las revisiones registradas. | `404` sin cartera. | RF-02, RF-04 |
| `GET /api/v1/portfolio/reviews/{reviewId}` | `200` con la valoración, comparación disponible, referencias y estado de la explicación. | `404` sin revisión. | RF-02–RF-05, RF-10 |
| `GET /api/v1/portfolio/cash-flows` | `200` con movimientos, entradas, retiradas y capital neto hasta la fecha solicitada. | `404` sin cartera. `422` por fecha inválida. | RF-06 |
| `POST /api/v1/portfolio/cash-flows` | `201` con una entrada o retirada manual. | `404` sin cartera. `422` por tipo, fecha o importe inválido. | RF-06 |
| `PUT /api/v1/portfolio/cash-flows/{flowId}` | `200` con el movimiento corregido y su trazabilidad para la revisión. | `404` sin movimiento. `422` por fecha o importe inválido. | RF-04, RF-06 |
| `GET /api/v1/portfolio/contribution-plans` | `200` con planes, vencimientos y previsión a doce meses. | `404` sin cartera. | RF-07–RF-09 |
| `POST /api/v1/portfolio/contribution-plans` | `201` con el plan creado. | `404` sin cartera. `422` por calendario, activo o importe inválido. | RF-07 |
| `PUT /api/v1/portfolio/contribution-plans/{planId}` | `200` con las condiciones actualizadas y la variación de la previsión. Conserva lo ya ejecutado. | `404` sin plan. `409` si está finalizado. `422` por condiciones inválidas. | RF-07, RF-09 |
| `POST /api/v1/portfolio/contribution-plans/{planId}/occurrences/{occurrenceId}/confirm` | `200` con el vencimiento resuelto y su movimiento confirmado. | `404` sin vencimiento. `409` ante resolución incompatible. `422` por fecha o importe inválido. | RF-06, RF-08 |
| `POST /api/v1/portfolio/contribution-plans/{planId}/occurrences/{occurrenceId}/skip` | `200` con el vencimiento omitido. | `404` sin vencimiento. `409` si ya se confirmó. | RF-08 |
| `POST /api/v1/portfolio/contribution-plans/{planId}/{action}` | `200` con cambio de estado y efecto en la previsión. Acciones admitidas `pause`, `resume` y `finish`. | `404` sin plan o acción admitida. `409` por transición incompatible. `422` por fecha efectiva inválida. | RF-08, RF-09 |
| `GET /api/v1/portfolio/contribution-plans/{planId}/assessment` | `200` con criterios, datos disponibles, preguntas y escenario calculable. Si falta información, identifica los datos pendientes. | `404` sin plan. | RF-09, RF-11, RF-12 |
| `DELETE /api/v1/portfolio` | `204` tras eliminar la cartera y su historial derivado. Repetir la solicitud conserva ese resultado. | `503` si falla la persistencia y el borrado no puede completarse. | RF-13 |

Una solicitud inválida a nivel de formato devuelve `400`. Los errores de persistencia o de fuentes no se convierten en estados de éxito. Las observaciones derivadas de la cartera se invalidan al corregir los datos de los que dependen o se identifican con la revisión histórica que las originó.

## 5. Decisiones de solución

| Id | Decisión | Motivo | Alternativa descartada | Riesgos |
|---|---|---|---|---|
| D-28 | Ejecutar en el equipo del usuario, con una única cartera persistente y sin cuenta de acceso. | Satisface la prueba de uso individual y permite retomar la sesión. | Servicio alojado privado con cuentas. | La persistencia local debe ser accesible solo desde el equipo y alcanzar también los datos derivados al borrar. |
| D-29 | Declarar el saldo de efectivo en la revisión y usar los flujos de dinero confirmados para calcular el capital neto aportado. | El historial inicial no registra todas las compraventas necesarias para reconstruir el efectivo. | Inferir el efectivo a partir de las aportaciones y retiradas. | Un saldo desactualizado afecta al valor y al peso del efectivo. Hacer visible el saldo usado en cada corte. |
| D-30 | Ante cotizaciones ausentes, mostrar el subtotal conocido y los activos pendientes. Calcular pesos y ranking solo con valoración completa y total positivo. | Evita atribuir concentración de cartera a partir de una cobertura parcial. | Usar el subtotal como denominador de los pesos. | La concentración puede quedar temporalmente indisponible. Mostrar qué posiciones impiden calcularla. |

Los contratos de la sección 4 son propuestas de este borrador. El catálogo definitivo y las dos decisiones técnicas con alternativas relevantes se indican en la sección 9.

## 6. Reglas para cada change

- Citar los RF que modifica y cubrir comportamientos observables con escenarios de caso normal y límite.
- Aplicar RED → GREEN → REFACTOR. Usar cortes y casos históricos controlados en las pruebas de valoración, cálculo y comparación.
- Mantener la separación por capas y los contratos bajo `/api/v1`. Justificar y fijar cualquier dependencia nueva según `openspec/config.yaml`.
- Registrar en `VALIDATION.md` comprobaciones ejecutadas y sus resultados. La validación manual y la firma corresponden a la persona responsable.
- Usar carteras ficticias y conservar la referencia y el permiso de uso de las fuentes empleadas en los casos.

## 7. Gate común de validación

| Id | Comprobación | Evidencia |
|---|---|---|
| G-01 | Los RF afectados tienen escenarios verificables y se cumplen por su vía de uso normal. | Identificadores de escenarios y resultados de pruebas de dominio, API o interfaz, según corresponda. |
| G-02 | Los cálculos y las transiciones afectadas son reproducibles y cubren casos límite. | Casos con corte fijo y resultados esperados para valoración parcial, comparación, confirmación repetida, pausa o corrección, según el alcance. |
| G-03 | Los datos y las evidencias del ámbito afectado conservan su trazabilidad y permisos de uso. | Referencias fechadas del caso y verificación de fuentes y de los estados sin evidencia suficiente. |
| G-04 | Si el cambio afecta al borrado o a la persistencia, se comprueba su comportamiento con datos existentes. | Recuperación de la cartera tras reinicio y comprobación de ausencia de cartera, historial y resultados asociados tras borrado. |
| G-05 | Al validar el flujo completo, se alcanzan ambos umbrales de comprensión. | Resultados anonimizados por tarea. Primera prueba con al menos cuatro de cinco en menos de tres minutos y sin ayuda. Segunda con al menos cuatro de cinco sin ayuda, incluido un caso de información insuficiente. |
| G-06 | La persona responsable valida el alcance entregado. | `VALIDATION.md` con resultados observados y firma humana. |

## 8. Matriz de trazabilidad

| R-XX | RF que lo cubren | Decisiones |
|---|---|---|
| R-01 | RF-01 | D-01, D-03, D-05, D-17, D-20–D-22, D-28, D-29 |
| R-02 | RF-02, RF-03 | D-04, D-17, D-18, D-21, D-22, D-24, D-30 |
| R-03 | RF-04, RF-05 | D-04, D-19, D-23, D-25, D-29 |
| R-04 | RF-06 | D-05, D-08, D-10, D-11, D-29 |
| R-05 | RF-07, RF-08 | D-09, D-10, D-14 |
| R-06 | RF-09 | D-11, D-14, D-15 |
| R-07 | RF-10 | D-02, D-06, D-18, D-27 |
| R-08 | RF-11, RF-12 | D-12, D-13, D-15, D-26, D-30 |
| R-09 | RF-13 | D-20, D-28 |
| R-10 | RF-14 | D-07, D-16, D-18, D-27 |

## 9. Riesgos y preguntas abiertas

| Id | Riesgo | Mitigación |
|---|---|---|
| RK-06 | La aplicación local conserva resultados derivados después del borrado. | Incluir análisis y almacenamiento temporal asociado en la comprobación de borrado y verificar el resultado tras reiniciar. |
| RK-07 | Una confirmación repetida crea dos entradas para la misma aportación. | Vincular un único movimiento a cada vencimiento confirmado y comprobar reintentos y transiciones incompatibles. |
| RK-08 | Una revisión histórica cambia de resultado tras corregir una posición o actualizar una fuente. | Conservar el corte, los datos observados y las referencias utilizadas e identificar las correcciones en la comparación. |

| Id | Pregunta | Recomendación y efecto |
|---|---|---|
| Q-01 | ¿El modelo se ejecutará en el propio equipo o se permitirá un proveedor externo para el análisis? | Empezar con ejecución local para mantener dentro del equipo los registros y motivos por los que se cambia un plan. Un proveedor externo ampliaría la compatibilidad con modelos y requeriría decidir qué campos pueden salir del equipo. Afecta a RF-10 y RF-11. |
| Q-02 | ¿Qué frecuencias recurrentes se admiten inicialmente y cómo se resuelven los meses sin el día de inicio? | Empezar con recurrencia mensual, como en el caso de uso de la entrevista, y usar el último día del mes cuando falte el día previsto, manteniendo el día original como referencia para los meses siguientes. Afecta a RF-07 y RF-09. |
| Q-03 | ¿Qué mercado, activos y fuentes se usarán en los casos de prueba? | Seleccionar un mercado en euros con un conjunto reducido de acciones y ETF, añadir criptoactivos con referencias en euros y cerrar el catálogo cuando estén verificados los permisos y cubiertos los casos de prueba. Afecta a RF-01, RF-02, RF-10 y RF-14. |

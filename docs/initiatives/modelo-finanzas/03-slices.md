# Slices — Multiagente finanzas

| Campo    | Valor                            |
| -------- | -------------------------------- |
| Estado   | Aprobado                         |
| Fecha    | 2026-12-16                       |
| Solución | [02-solution.md](02-solution.md) |
| PRD      | [01-prd.md](01-prd.md)           |

## 1. Progreso

| Slice | Issue | Changes previstos | Estado | Archivado |
|---|---|---|---|---|
| S-01 | [#3](https://github.com/PauCV22/Harness/issues/3) | `modelo-finanzas-base` ([#9](https://github.com/PauCV22/Harness/issues/9)), `value-historical-portfolio` ([#10](https://github.com/PauCV22/Harness/issues/10)) | En curso | [`modelo-finanzas-base`](../../../openspec/changes/archive/2026-12-17-modelo-finanzas-base/) · 2026-12-17 |
| S-02 | [#4](https://github.com/PauCV22/Harness/issues/4) | `record-portfolio-cash-flows` ([#11](https://github.com/PauCV22/Harness/issues/11)), `compare-portfolio-reviews` ([#12](https://github.com/PauCV22/Harness/issues/12)) | Pendiente | — |
| S-03 | [#5](https://github.com/PauCV22/Harness/issues/5) | `explain-portfolio-changes` ([#13](https://github.com/PauCV22/Harness/issues/13)) | Pendiente | — |
| S-04 | [#6](https://github.com/PauCV22/Harness/issues/6) | `schedule-contributions` ([#14](https://github.com/PauCV22/Harness/issues/14)), `resolve-contribution-occurrences` ([#15](https://github.com/PauCV22/Harness/issues/15)), `manage-contribution-plan-status` ([#16](https://github.com/PauCV22/Harness/issues/16)) | Pendiente | — |
| S-05 | [#7](https://github.com/PauCV22/Harness/issues/7) | `assess-contribution-strategy` ([#17](https://github.com/PauCV22/Harness/issues/17)) | Pendiente | — |
| S-06 | [#8](https://github.com/PauCV22/Harness/issues/8) | `erase-portfolio-history` ([#18](https://github.com/PauCV22/Harness/issues/18)) | Pendiente | — |

Los changes son previsiones. Cada slice se cierra con su gate específico, las comprobaciones aplicables del gate común de la solución y el `VALIDATION.md` firmado por la persona responsable para cada change.

## 2. Mapa de slices

```mermaid
flowchart LR
    S01["S-01 · Cartera y valoración"] --> S02["S-02 · Movimientos y comparación"]
    S02 --> S03["S-03 · Explicación con evidencia"]
    S03 --> S04["S-04 · Aportaciones y previsión"]
    S04 --> S05["S-05 · Valoración del plan"]
    S05 --> S06["S-06 · Borrado del historial"]
```

## 3. Orden y motivo

1. **Cartera y valoración.** Se valida primero el recorrido local de extremo a extremo con la mínima cartera útil. La puesta en marcha técnica acompaña a ese recorrido. Los casos y permisos de uso de las fuentes (Q-03) deben concretarse antes de cerrar S-01.
2. **Movimientos y comparación.** Las revisiones reproducibles permiten explicar diferencias en el tiempo. Incorporar antes los movimientos confirmados permite que la comparación distinga flujos, cambios de posición, correcciones y precios.
3. **Explicación con evidencia.** Con el cambio cuantificado se prueba pronto si el análisis ayuda a interpretarlo y si el usuario puede contrastar sus afirmaciones. La ejecución local o externa del modelo (Q-01) debe resolverse antes de proponer este change.
4. **Aportaciones y previsión.** Se reutiliza el registro de movimientos para confirmar aportaciones sin duplicarlas. El calendario y la gestión de vencimientos aportan valor por sí mismos y dan al análisis del plan una base conocida. La frecuencia y la regla de fin de mes (Q-02) deben resolverse antes de proponer el change de calendario.
5. **Valoración del plan.** Se combinan los pesos y las previsiones anteriores para evaluar la estrategia a precios constantes y explicar qué cambia al pausar un plan.
6. **Borrado del historial.** Se comprueba de extremo a extremo cuando ya existen todos los tipos de datos asociados, incluidos los resultados del análisis. La prueba se realiza tras completar los dos recorridos de comprensión y antes del cierre de la primera versión.

Q-01 a Q-03 siguen abiertas en la solución. Su exploración corresponde a los changes indicados y debe resolverlas en el documento de solución antes de aplicar las decisiones afectadas.

## 4. Slices

### S-01 · Crear y valorar una cartera de prueba ([#3](https://github.com/PauCV22/Harness/issues/3))

| Campo | Valor |
|---|---|
| Valor | Crear una cartera ficticia local, retomarla y consultar cuánto vale en euros y el peso de cada posición cuando la valoración está completa. |
| Requisitos | RF-01 (creación, consulta y persistencia), RF-02, RF-03, RF-14 (casos históricos de valoración). |
| Decisiones | D-03, D-04, D-17, D-18, D-21, D-22, D-24, D-27–D-30. |
| Depende de | Ninguno. |
| Changes previstos | `modelo-finanzas-base` ([#9](https://github.com/PauCV22/Harness/issues/9)) — entrega el recorrido mínimo para registrar la cartera, con el arranque técnico necesario. `value-historical-portfolio` ([#10](https://github.com/PauCV22/Harness/issues/10)) — incorpora revisiones y valoración con cotizaciones históricas. |

| Id | Comprobación | Evidencia |
|---|---|---|
| S-01-G1 | Se registra la cartera desde la interfaz, se cierra la aplicación y se recuperan las posiciones y el efectivo declarado al retomarla. | Prueba del flujo local con datos antes y después del reinicio. |
| S-01-G2 | Una cartera mixta usa la última cotización hasta un corte fijo y muestra el origen y la hora del precio de cada activo. El total incluye el efectivo. | Caso histórico con precios esperados de una acción, un ETF y un criptoactivo y permiso de uso registrado. |
| S-01-G3 | Si falta un precio se identifica el activo y se muestra el subtotal parcial. Los pesos y el ranking requieren un total completo y positivo. | Casos reproducibles de valoración completa, parcial y con total cero. |

### S-02 · Registrar movimientos y comparar revisiones ([#4](https://github.com/PauCV22/Harness/issues/4))

| Campo | Valor |
|---|---|
| Valor | Saber cuánto dinero ha entrado y salido, qué cambió desde la última revisión y qué posiciones contribuyeron más al cambio. |
| Requisitos | RF-01 (corrección de posiciones), RF-04 (comparación, correcciones y flujos manuales), RF-05, RF-06 (movimientos manuales y capital neto). |
| Decisiones | D-04, D-05, D-08, D-11, D-19, D-23, D-25, D-29. |
| Depende de | S-01. |
| Changes previstos | `record-portfolio-cash-flows` ([#11](https://github.com/PauCV22/Harness/issues/11)) — permite registrar y corregir entradas y retiradas y consultar el capital neto. `compare-portfolio-reviews` ([#12](https://github.com/PauCV22/Harness/issues/12)) — compara revisiones y distingue precios, posiciones, efectivo, flujos y correcciones. |

| Id | Comprobación | Evidencia |
|---|---|---|
| S-02-G1 | Un ingreso y una retirada se reflejan una vez en el capital neto. El saldo de efectivo declarado se muestra por separado y comprar con efectivo existente no genera una entrada. | Prueba de recorrido con movimientos y saldos esperados. |
| S-02-G2 | La primera revisión fija la referencia. En la siguiente se identifican la mayor contribución absoluta, las contribuciones que se compensan y las no calculables. La variación total requiere dos valoraciones completas. | Dos revisiones de corte fijo con contribuciones esperadas y una variante de precio ausente. |
| S-02-G3 | Una cantidad o un movimiento corregidos aparecen como corrección en la comparación y se conserva la revisión anterior. | Registro de la revisión original y resultado observable de la comparación tras corregir. |

### S-03 · Contrastar la explicación de los cambios ([#5](https://github.com/PauCV22/Harness/issues/5))

| Campo | Valor |
|---|---|
| Valor | Consultar por qué pudo cambiar la cartera y comprobar qué evidencia respalda cada explicación. |
| Requisitos | RF-10, RF-14 (primera prueba de comprensión). |
| Decisiones | D-02, D-06, D-07, D-18, D-25, D-27. |
| Depende de | S-02. |
| Changes previstos | `explain-portfolio-changes` ([#13](https://github.com/PauCV22/Harness/issues/13)) — muestra hechos, interpretaciones, fuentes e incertidumbre a partir de la comparación. |

| Id | Comprobación | Evidencia |
|---|---|---|
| S-03-G1 | La explicación cita fuentes fechadas para las afirmaciones relevantes, muestra discrepancias e indica cuándo no puede establecerse una causa. Si el análisis está indisponible se pueden consultar los cálculos y las fuentes. | Salidas revisadas con casos de evidencia suficiente, discrepante e insuficiente y uno de indisponibilidad. |
| S-03-G2 | Al menos cuatro de cinco inversores identifican en menos de tres minutos y sin ayuda la principal contribución, la posición de mayor peso y la evidencia disponible. La tarea incluye contribuciones que se compensan. | Resultados anonimizados con tiempo, respuestas y verificaciones por participante. |

### S-04 · Gestionar el plan de aportaciones y su previsión ([#6](https://github.com/PauCV22/Harness/issues/6))

| Campo | Valor |
|---|---|
| Valor | Saber qué aportaciones están previstas, cuáles se hicieron y cómo una pausa o finalización cambia la previsión a doce meses. |
| Requisitos | RF-04 (flujos confirmados desde planes), RF-06 (confirmación de un vencimiento), RF-07, RF-08, RF-09 (previsión y diferencia cuantitativa). |
| Decisiones | D-08–D-11, D-14, D-15. |
| Depende de | S-03 por orden de entrega. Reutiliza el registro de movimientos de S-02. |
| Changes previstos | `schedule-contributions` ([#14](https://github.com/PauCV22/Harness/issues/14)) — registra planes y muestra sus vencimientos y la previsión. `resolve-contribution-occurrences` ([#15](https://github.com/PauCV22/Harness/issues/15)) — confirma u omite vencimientos e integra las confirmaciones con el registro de movimientos. `manage-contribution-plan-status` ([#16](https://github.com/PauCV22/Harness/issues/16)) — pausa, reanuda o finaliza un plan y muestra el efecto sobre la previsión. |

| Id | Comprobación | Evidencia |
|---|---|---|
| S-04-G1 | Un plan puntual y otro recurrente muestran su estado y calendario. Un vencimiento sin resolver aparece como pendiente y queda separado de la previsión futura. | Casos con fecha de referencia fija y calendario esperado, incluidos los límites de la frecuencia acordada. |
| S-04-G2 | Confirmar una aportación con fecha o importe distinto actualiza una sola vez el capital neto y el flujo de la revisión. Repetir la confirmación no duplica el movimiento y omitir el vencimiento no genera un ingreso. | Prueba del recorrido desde el plan hasta movimientos y comparación, con reintento de confirmación. |
| S-04-G3 | Una pausa o finalización con fecha efectiva cambia la previsión sobre el mismo horizonte y conserva lo ya ejecutado. Se puede registrar el cambio con o sin motivo. | Previsión antes y después, calendario resultante y movimientos ejecutados. |

### S-05 · Valorar la estrategia de aportación ([#7](https://github.com/PauCV22/Harness/issues/7))

| Campo | Valor |
|---|---|
| Valor | Entender cómo afecta el plan al peso de un activo y qué aspectos del plan requieren revisar el objetivo o aportar más información. |
| Requisitos | RF-09 (motivo del cambio y relación con el objetivo), RF-11, RF-12, RF-14 (segunda prueba de comprensión). |
| Decisiones | D-02, D-12, D-13, D-15, D-16, D-26, D-30. |
| Depende de | S-04. Reutiliza la valoración de S-01 y el análisis con evidencia de S-03. |
| Changes previstos | `assess-contribution-strategy` ([#17](https://github.com/PauCV22/Harness/issues/17)) — ofrece la valoración explicativa del plan y el escenario de concentración a precios constantes. |

| Id | Comprobación | Evidencia |
|---|---|---|
| S-05-G1 | Con valoración completa, el escenario muestra el peso actual y el estimado a precios constantes. Distingue el efectivo y las aportaciones pendientes de asignar. Si la valoración es parcial se indica la limitación. | Casos reproducibles con cantidades, importes, pesos esperados y variante sin precio. |
| S-05-G2 | La evaluación se apoya en el objetivo y horizonte declarados. Si falta información, indica qué criterio queda pendiente. Si se aporta el motivo de una pausa, lo relaciona con el objetivo cuando puede y mantiene el alcance explicativo. | Salidas revisadas para planes con información completa e insuficiente y para una pausa con motivo. |
| S-05-G3 | Al menos cuatro de cinco participantes explican sin ayuda el criterio aplicado, el dato en que se apoya y el efecto de pausar el plan. La prueba incluye un caso con información insuficiente. | Resultados anonimizados y evaluación por tarea según los criterios de la solución. |

### S-06 · Borrar la cartera y su historial ([#8](https://github.com/PauCV22/Harness/issues/8))

| Campo | Valor |
|---|---|
| Valor | Eliminar la cartera ficticia y todos los datos asociados desde la aplicación y poder iniciar una prueba limpia. |
| Requisitos | RF-13. |
| Decisiones | D-20, D-28. |
| Depende de | S-05. |
| Changes previstos | `erase-portfolio-history` ([#18](https://github.com/PauCV22/Harness/issues/18)) — incorpora el borrado de la cartera, su historial y los análisis asociados. |

| Id | Comprobación | Evidencia |
|---|---|---|
| S-06-G1 | Tras borrar una cartera con posiciones, movimientos, planes, revisiones y análisis, el historial deja de estar disponible. El resultado persiste tras reiniciar y repetir el borrado. Se puede crear una cartera limpia. | Prueba de extremo a extremo con una cartera poblada, comprobaciones tras reinicio y alta de la nueva cartera. |
| S-06-G2 | El cierre de la primera versión acredita ambos umbrales de comprensión y conserva la evidencia de las pruebas realizadas. | Resultados anonimizados de S-03-G2 y S-05-G3 referenciados en la validación del cierre. |

## 5. Fuera de este backlog

Los 14 requisitos funcionales aprobados tienen cobertura. Se aplazan el aprendizaje guiado, las alertas, la conexión con brókeres, las órdenes, las recomendaciones de inversión y las predicciones. También quedan para ampliaciones el coste de adquisición, la rentabilidad desde compra, el historial de compraventas, el análisis multimoneda y la oferta a terceros. Los motivos figuran en los no-objetivos del [PRD](01-prd.md).

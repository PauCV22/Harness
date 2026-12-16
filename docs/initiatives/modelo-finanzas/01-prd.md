# PRD — Multiagente finanzas

| Campo | Valor                                                                          |
|---|---|
| Estado | Aprobado                                                                       |
| Fecha | 2026-12-16                                                                     |
| Brief | [00-brief.md](00-brief.md)                                                     |
| Ejes cerrados | Usuario y alcance, valoración, aportaciones, análisis, privacidad y validación |
| Ejes abiertos | Ninguno para la primera versión                                                |

## 1. Resumen

El inversor particular que ya tiene una cartera consulta precios, noticias y registros propios para entender qué ha cambiado y cuánto depende de cada posición. La primera versión reúne la valoración, la comparación entre revisiones y el seguimiento de las aportaciones en una herramienta privada de uso individual. El análisis vincula sus observaciones a datos y fuentes verificables, expresa la incertidumbre y ayuda a revisar la coherencia de los planes de aportación con los objetivos declarados. La utilidad se comprobará con inversores particulares y carteras ficticias.

## 2. Contexto y problema

### 2.1 Situación actual

Según el brief, el inversor consulta la cartera en el bróker, busca cotizaciones y noticias en varias webs y mantiene registros en hojas de cálculo. Debe reunir esa información por su cuenta para revisar la cartera.

```mermaid
flowchart LR
    A["Bróker · posiciones"] --> D["Inversor reúne y contrasta datos"]
    B["Webs · cotizaciones y noticias"] --> D
    C["Hoja de cálculo · movimientos"] --> D
    D --> E["Revisión de la cartera"]
```

### 2.2 Problemas

- Revisar varios activos en distintas fuentes consume tiempo y dificulta identificar qué posición explica el cambio de valor.
- Las noticias pueden discrepar y la coincidencia temporal con un movimiento de precio puede confundirse con evidencia causal.
- Los cambios de precio, las operaciones y las entradas o salidas de dinero dificultan interpretar la evolución de la cartera.
- Un plan recurrente puede cambiar o interrumpirse. El inversor necesita distinguir lo previsto de lo ejecutado y entender cómo el cambio afecta a su previsión.

## 3. Objetivo y no-objetivos

**Objetivo.** Conseguir que al menos cuatro de cinco inversores particulares interpreten y contrasten en menos de tres minutos, sin ayuda y con una cartera ficticia, los cambios y la concentración de la cartera.

**No-objetivos.**

- El aprendizaje guiado para principiantes se aplaza para validar primero el flujo recurrente de los inversores que ya tienen cartera (D-01).
- Las órdenes, la conexión con brókeres, las alertas, las recomendaciones de compra, venta, cambio de importe o asignación y las predicciones de mercado quedan fuera del flujo explicativo y manual acordado (D-02, D-04, D-12).
- El coste de adquisición, la ganancia o pérdida desde la compra y el historial de compraventas quedan aplazados porque el flujo puede validarse con posiciones y flujos de dinero (D-05, D-08, D-19).
- El análisis en la moneda original de la transacción, la conversión y la moneda de presentación elegida por el usuario se aplazan hasta ampliar la cobertura monetaria (D-22).
- El servicio a terceros, la elección de proveedor para ese servicio y la monetización se aplazan hasta validar el uso privado y revisar sus condiciones (D-03, D-27).

## 4. Usuarios

El usuario principal es el inversor particular que ya tiene una cartera y revisa activamente sus posiciones. Puede ser también un aficionado que quiere contrastar su criterio o una persona con conocimientos que desea entender mejor el riesgo antes de decidir. Los principiantes pueden leer las explicaciones, con el aprendizaje guiado fuera del alcance inicial. El mismo usuario registra la cartera de prueba, gestiona su plan y revisa el análisis.

## 5. Evidencia y supuestos

- El [brief](00-brief.md) describe la dispersión de fuentes, el esfuerzo de revisión y la dificultad para interpretar la concentración y las noticias.
- Las decisiones de la sección 6 proceden de la entrevista y de la confirmación final del alcance.
- **[SUPUESTO]** Los casos históricos con carteras ficticias representan suficientemente la revisión habitual para evaluar la utilidad inicial. Las pruebas D-07 y D-16 aportarán evidencia.

## 6. Decisiones

### A. Usuario, alcance y validación

| Id | Decisión | Motivo | Alternativa descartada |
|---|---|---|---|
| D-01 | Priorizar al inversor particular que ya tiene cartera. | Tiene una tarea recurrente y comprobable. | Priorizar el aprendizaje guiado desde cero. |
| D-02 | Explicar cambios, riesgos observables y evidencia, diferenciando hechos, interpretaciones e incertidumbre. | El usuario puede contrastar el análisis y tomar sus propias decisiones. | Dar órdenes, sugerir compras o ventas o recomendar asignaciones personalizadas. |
| D-03 | Empezar con una herramienta individual y privada y carteras ficticias. | Permite validar el flujo antes de decidir sobre distribución y cobro. | Lanzar un servicio compartido o de pago desde el inicio. |
| D-04 | Registrar una cartera de prueba, mostrar su valor y concentración y compararla con la última revisión. | Resuelve el recorrido frecuente descrito en el brief. | Empezar con conexión al bróker, alertas o predicciones. |
| D-07 | Al menos cuatro de cinco inversores deben identificar sin ayuda, en menos de tres minutos, la posición que más contribuyó al cambio, la de mayor peso y la evidencia disponible. La prueba incluye interpretar las contribuciones que se compensan (D-25). | Mide rapidez, comprensión y capacidad de contraste. | Medir el éxito solo con satisfacción declarada. |
| D-16 | En una segunda prueba, al menos cuatro de cinco participantes deben explicar sin ayuda el criterio aplicado por el modelo, el dato en que se apoya y el efecto de pausar un plan. Se incluye un caso con información insuficiente. | Comprueba que pueden usar y cuestionar la valoración. | Evaluar la opinión por su aceptación o por una puntuación genérica. |

### B. Posiciones, aportaciones y planes

| Id | Decisión | Motivo | Alternativa descartada |
|---|---|---|---|
| D-05 | Registrar posiciones, entradas y retiradas de dinero y planes de aportación. Aplazar el coste de compra y el detalle de compraventas. | El inversor quiere analizar lo aportado y lo previsto además del valor de las posiciones. | Pedir solo identificador y cantidad de cada activo. |
| D-08 | Registrar con fecha e importe cada entrada o retirada, incluido el dinero ingresado que sigue en efectivo. Una compra con efectivo de la cartera no es una nueva aportación. | Permite calcular el capital aportado y retirado sin duplicar movimientos. | Contabilizar las compras como nuevas entradas. |
| D-09 | Admitir planes puntuales con importe y fecha y planes recurrentes con importe, inicio, frecuencia y fin opcional. Distinguir planes previstos de planes ya en marcha. | Refleja aportaciones futuras y hábitos en curso. | Admitir solo recurrencias mensuales que ya se están ejecutando. |
| D-10 | Confirmar cada aportación ejecutada con su fecha e importe reales, incluidas las recurrentes. | La ejecución puede variar en fecha e importe o saltarse un periodo. | Registrar automáticamente cada vencimiento como ejecutado. |
| D-11 | Mostrar ingresos, retiradas y capital neto aportado, junto con la previsión de aportaciones a doce meses conforme al plan. | Permite comprender el compromiso pasado y futuro. | Mezclar importes confirmados y previstos o proyectar rentabilidades. |
| D-14 | Marcar la aportación vencida como pendiente de confirmación. Preguntar si se realizó, se omitió, se pausó el plan o se terminó. En los dos últimos casos, registrar desde cuándo y permitir indicar el motivo. | Distingue demoras, omisiones y cambios de estrategia. | Inferir el abandono por falta de confirmación o exigir el motivo. |
| D-15 | Cuantificar el efecto del cambio de plan sobre la previsión a doce meses y relacionar el motivo con el objetivo declarado cuando el usuario decide compartirlo. | Ayuda a entender el impacto de la decisión y su contexto. | Mostrar solo el nuevo total o atribuir un motivo sin evidencia. |
| D-23 | Permitir corregir cantidades o aportaciones erróneas, conservar la revisión previa e identificar la corrección al comparar. | Evita atribuir un error de registro a operaciones o al mercado. | Sobrescribir el histórico o tratar la corrección como una operación. |

### C. Evidencia y valoración del plan

| Id | Decisión | Motivo | Alternativa descartada |
|---|---|---|---|
| D-06 | Dar fuente y fecha para cada afirmación relevante. Mostrar discrepancias e indicar cuándo falta evidencia, sin inferir causalidad por coincidencia temporal. | El usuario puede contrastar las explicaciones. | Dar una causa única aunque las fuentes discrepen o sean insuficientes. |
| D-12 | Valorar si la aportación a un activo es coherente con el objetivo declarado, señalar su efecto en la concentración y plantear preguntas para revisar el plan. Quedan fuera las indicaciones de compra, venta y cambios de activo o importe. | Ayuda al usuario a pulir su razonamiento dentro del alcance explicativo. | Limitarse a repetir el plan o prescribir una estrategia. |
| D-13 | Pedir activo, importe, frecuencia, objetivo y horizonte para valorar un plan dirigido a un activo. Limitar la valoración a los aspectos para los que haya información suficiente y solicitar los datos que falten. | Cada observación puede vincularse a criterios y datos concretos. | Emitir un juicio global con datos incompletos. |
| D-26 | Estimar el peso futuro con los importes del plan vigente y a precios constantes. Identificar por separado el efectivo y el dinero pendiente de asignar. | Aísla el efecto de las aportaciones sobre la concentración. | Predecir precios futuros o asumir el destino de importes sin asignar. |

### D. Valoración de cartera y fuentes

| Id | Decisión | Motivo | Alternativa descartada |
|---|---|---|---|
| D-17 | Incluir acciones y ETF cotizados en euros en un único mercado y efectivo en euros. | Acota la valoración inicial. | Cubrir varios mercados y monedas desde el inicio. |
| D-18 | Usar casos históricos reproducibles, precios de cierre fechados, comunicados oficiales y fuentes periodísticas identificables. Incluir evidencia suficiente, discrepancias y evidencia insuficiente. Si falta un precio, identificar el activo y marcar como parcial la valoración afectada. | Permite comprobar explicaciones y detectar cobertura incompleta. | Depender de cotizaciones en tiempo real o presentar como completo un total incompleto. |
| D-19 | Distinguir el efecto de los precios con las cantidades de la revisión anterior, los flujos confirmados y los cambios de posición. Mostrar los cambios de posición sin atribuirles rentabilidad exacta. La primera revisión fija la referencia. | Distingue movimientos del mercado, del dinero y de la composición con los datos disponibles. | Atribuir toda la variación a precios o presentar rentabilidad exacta sin historial. |
| D-21 | Añadir un conjunto limitado de criptoactivos cotizados en euros con fuente y hora de referencia. | Permite validar una cartera mixta teniendo en cuenta los horarios distintos de cotización. | Posponer cualquier criptoactivo o admitir un catálogo sin límite. |
| D-22 | Valorar en euros en la primera versión. Para la ampliación, conservar el importe y la moneda originales de cada transacción, analizar en esa moneda y permitir elegir la moneda de presentación y agregación. | La divisa original conserva el contexto de la operación. | Incorporar conversión en la primera versión o sustituir el importe original por el convertido. |
| D-24 | Fijar fecha y hora de corte de cada revisión y usar para cada activo la última cotización de referencia disponible hasta ese momento, mostrando su fecha y hora. | Permite interpretar cotizaciones con distintos calendarios. | Exigir coincidencia de las horas de cotización u ocultar su antigüedad. |
| D-25 | Destacar las principales contribuciones al alza y a la baja e identificar la de mayor importe absoluto. | Las contribuciones pueden compensarse aunque sean relevantes. | Mostrar solo la variación neta o destacar solo las contribuciones positivas. |

### E. Privacidad y distribución

| Id | Decisión | Motivo | Alternativa descartada |
|---|---|---|---|
| D-20 | Guardar solo posiciones, movimientos, revisiones y datos del plan necesarios para retomar la prueba. El motivo es opcional. Permitir borrar la cartera y su historial completo y prescindir de nombre, credenciales del bróker y datos bancarios. | Reduce los datos necesarios para el uso privado. | Exigir identificación, credenciales o conservar el historial tras borrar la cartera. |
| D-27 | Verificar el permiso de uso de las fuentes de los casos privados. Si se plantea un servicio a terceros, revisar las condiciones de redistribución, la protección de la cartera y el alcance del análisis antes de elegir proveedor y modelo comercial. | Permite validar el flujo con casos autorizados y evaluar la futura distribución en su contexto. | Presuponer que el acceso gratuito permite redistribuir o decidir ya el proveedor y el precio. |

## 7. Requisitos de alto nivel

| Id | Requisito | Decisiones |
|---|---|---|
| R-01 | Registrar y retomar una cartera ficticia de uso individual con las posiciones y el efectivo admitidos. | D-01, D-03, D-05, D-17, D-20, D-21, D-22 |
| R-02 | Mostrar valor y peso de las posiciones en euros, con el corte y la referencia de cada precio, e identificar valoraciones parciales. | D-04, D-17, D-18, D-21, D-22, D-24 |
| R-03 | Tomar la primera revisión como referencia y comparar las posteriores, mostrando las contribuciones positivas y negativas, los cambios de posiciones, los flujos y las correcciones. | D-04, D-19, D-23, D-25 |
| R-04 | Registrar entradas y retiradas y consultar el capital neto aportado a la fecha. | D-05, D-08, D-10, D-11 |
| R-05 | Registrar y revisar aportaciones puntuales y recurrentes, las ejecutadas y pendientes, y las omisiones, pausas y finalizaciones. | D-09, D-10, D-14 |
| R-06 | Consultar la previsión de aportaciones a doce meses y el efecto de cambios del plan, incluido el contexto del motivo si se aporta. | D-11, D-14, D-15 |
| R-07 | Consultar explicaciones con evidencia fechada y verificar discrepancias, incertidumbre y ausencia de evidencia. | D-02, D-06, D-18, D-27 |
| R-08 | Revisar la coherencia del plan de aportación con el objetivo declarado y su efecto estimado sobre el peso del activo a precios constantes. | D-12, D-13, D-15, D-26 |
| R-09 | Borrar la cartera de prueba y su historial completo. | D-03, D-20 |
| R-10 | Ejecutar las dos pruebas de comprensión con carteras ficticias y casos históricos reproducibles. | D-07, D-16, D-18, D-25, D-27 |

## 8. Riesgos

| Id | Riesgo | Mitigación |
|---|---|---|
| RK-01 | El usuario interpreta una hipótesis como una causa confirmada. | Citar la evidencia, expresar la incertidumbre y probar casos con fuentes contradictorias o insuficientes. |
| RK-02 | Una cotización incompleta o antigua da una impresión errónea del valor. | Mostrar la referencia temporal e identificar valoraciones parciales. |
| RK-03 | Un cambio aparente procede de un ingreso, una compra o un error de registro. | Distinguir flujos confirmados, cambios de posición, efecto de precios y correcciones. |
| RK-04 | El usuario interpreta un escenario de aportaciones como previsión de rentabilidad. | Declarar el supuesto de precios constantes y mostrar qué parte del cambio corresponde al plan. |
| RK-05 | Una fuente disponible para consulta carece de permiso para el uso previsto. | Verificar sus condiciones antes de usarla en los casos y volver a evaluarlas si se plantea distribuir el servicio. |

## 9. Preguntas abiertas

Ninguna para el alcance acordado. La selección de activos, mercado y fuentes concretas se resolverá en el diseño de la solución dentro de los criterios de este PRD.

## Anexo A. Glosario

| Término | Significado |
|---|---|
| Cartera de prueba | Conjunto ficticio de posiciones y efectivo de un inversor. |
| Posición | Cantidad de un activo concreto incluida en la cartera. |
| Peso | Proporción que representa una posición sobre el valor de la cartera. |
| Concentración | Grado en que el valor de la cartera depende de una o pocas posiciones. |
| Revisión | Observación de la cartera en una fecha y hora de corte. |
| Cotización de referencia | Último precio disponible para un activo hasta la hora de corte, con su fuente y marca temporal. |
| Contribución al cambio de valor | Efecto del cambio de precio de una posición calculado con su cantidad en la revisión anterior. |
| Aportación confirmada | Entrada de dinero con fecha e importe reales comunicados por el usuario. |
| Capital neto aportado | Entradas de dinero confirmadas menos retiradas confirmadas. |
| Plan de aportación | Intención registrada de aportar dinero una vez o de forma recurrente, con la información necesaria para revisar su ejecución y su objetivo. |
| Previsión de aportaciones | Suma de los importes que se espera aportar según el plan vigente en los próximos doce meses. |
| Corrección | Rectificación de un dato registrado por error que se identifica al comparar revisiones. |

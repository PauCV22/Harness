# local-portfolio Specification

## Purpose

Permitir que un inversor registre y retome una cartera de prueba individual con posiciones y efectivo declarado en euros.

## Requirements

### Requirement: Consulta del catálogo de activos admitidos

La aplicación SHALL ofrecer un catálogo ficticio local para seleccionar los activos admitidos en la cartera de prueba (RF-01).

#### Scenario: Catálogo disponible

- **WHEN** la persona consulta el catálogo para registrar su cartera
- **THEN** la interfaz muestra los activos admitidos y `GET /api/v1/cases` devuelve `200` con los casos habilitados y sus activos identificados por instrumento y mercado cuando corresponda.

#### Scenario: Catálogo indisponible

- **WHEN** el catálogo no se puede consultar
- **THEN** `GET /api/v1/cases` devuelve `503` y la interfaz indica que la selección de activos no está disponible.

### Requirement: Alta de una única cartera de prueba

La aplicación SHALL permitir registrar una única cartera de prueba local sin cuenta, con un saldo de efectivo declarado en euros y una posición por activo admitido en el caso. La API SHALL intercambiar importes y cantidades como decimales en texto (RF-01).

#### Scenario: Alta con posiciones admitidas

- **WHEN** no hay cartera y la persona registra un saldo válido y posiciones válidas, incluida una cantidad fraccionaria de un criptoactivo admitido
- **THEN** `POST /api/v1/portfolio` devuelve `201` con la cartera creada y la interfaz muestra las posiciones y el saldo registrado.

#### Scenario: Cartera vacía

- **WHEN** se registra una cartera sin posiciones, con un caso admitido y efectivo cero
- **THEN** el alta devuelve `201` con una lista vacía de posiciones y el saldo declarado.

#### Scenario: Datos de alta inválidos

- **WHEN** se solicita el alta con un caso desconocido, un activo ajeno al caso, un activo repetido, un efectivo negativo o con más de dos decimales, una cantidad cero o negativa, o un valor que no se envía en texto decimal
- **THEN** `POST /api/v1/portfolio` devuelve `422` y no se guarda ninguna parte del alta.

#### Scenario: Segunda alta

- **WHEN** se solicita otra alta válida y ya existe una cartera
- **THEN** `POST /api/v1/portfolio` devuelve `409` y una consulta posterior devuelve los datos de la cartera original.

### Requirement: Recuperación de la cartera de prueba

La aplicación SHALL recuperar la cartera registrada al volver a abrir la aplicación (RF-01, S-01-G1).

#### Scenario: Recuperación tras reiniciar

- **WHEN** la persona registra la cartera desde la interfaz, cierra la aplicación y vuelve a abrirla
- **THEN** `GET /api/v1/portfolio` devuelve `200` y la interfaz muestra el saldo y las posiciones guardados sin pérdida de precisión.

#### Scenario: Consulta antes del alta

- **WHEN** la persona abre la aplicación sin una cartera registrada
- **THEN** `GET /api/v1/portfolio` devuelve `404` y la interfaz ofrece el alta.

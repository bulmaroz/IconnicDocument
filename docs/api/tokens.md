---
id: tokens
title: Tokens API
sidebar_label: Tokens
---

# API de Tokens

Gestión de tokens JWT de autenticación. Incluye funcionalidad de logout para desactivar sesiones.

## Obtener Todos los Tokens

Obtiene una lista de todos los tokens del sistema.

- **URL:** `/api/tokens`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_token": 1,
    "id_usuario": 2,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "fecha_expiracion": "2023-10-27T11:00:00.000Z",
    "activo": 1
  }
]
```

---

## Obtener Token por ID

Obtiene un token específico por su ID.

- **URL:** `/api/tokens/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del token |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_token": 1,
  "id_usuario": 2,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "fecha_expiracion": "2023-10-27T11:00:00.000Z",
  "activo": 1
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Token no encontrado"
}
```

---

## Crear Token

Crea un nuevo token en el sistema.

- **URL:** `/api/tokens`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `id_usuario` | Integer | ID del usuario propietario |
| `token` | String | Token JWT |
| `fecha_expiracion` | DateTime | Fecha de expiración |
| `activo` | Boolean | Estado del token (1=activo, 0=inactivo) |

**Nota:** Normalmente los tokens se crean automáticamente durante el login.

**Ejemplo:**

```json
{
  "id_usuario": 2,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "fecha_expiracion": "2023-10-27T13:00:00",
  "activo": 1
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Token creado correctamente",
  "id": 3
}
```

---

## Logout (Desactivar Tokens)

Desactiva todos los tokens activos de un usuario específico.

- **URL:** `/api/tokens/logout/:id_usuario`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id_usuario` | Integer | ID del usuario |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Sesión cerrada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "No active token found for this user"
}
```

**Nota Importante:** Este endpoint desactiva TODOS los tokens activos del usuario, cerrando todas sus sesiones.

---

## Actualizar Token

Actualiza un token existente.

- **URL:** `/api/tokens/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del token a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "id_usuario": 2,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "fecha_expiracion": "2023-10-27T14:00:00",
  "activo": 1
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Token actualizado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Token no encontrado"
}
```

---

## Eliminar Token

Elimina un token del sistema.

- **URL:** `/api/tokens/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del token a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Token eliminado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Token no encontrado"
}
```

---

## Flujo de Tokens

### 1. Creación (Login)
- POST /api/usuarios/login
- Sistema genera token JWT
- Token se guarda en tabla Tokens
- Token se devuelve al cliente

### 2. Uso
- GET /api/recurso
- Header: Authorization: Bearer token
- Sistema valida token
- Verifica que esté activo y no expirado

### 3. Cierre de Sesión
- POST /api/tokens/logout/:id_usuario
- Todos los tokens del usuario se marcan como inactivos
- Usuario debe hacer login nuevamente

## Estados del Token

- **activo = 1:** Token válido y puede usarse
- **activo = 0:** Token desactivado (logout o revocado)

## Seguridad

- Los tokens expiran automáticamente después de 1 hora
- El logout desactiva todos los tokens del usuario
- Los tokens inactivos no pueden usarse para autenticación

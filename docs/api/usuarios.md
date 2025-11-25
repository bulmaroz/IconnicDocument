---
id: usuarios
title: Usuarios API
sidebar_label: Usuarios
---

# API de Usuarios

Gestión de usuarios del sistema Iconnics, incluyendo autenticación con JWT, registro, y operaciones CRUD.

## Obtener Todos los Usuarios

Obtiene una lista de todos los usuarios registrados en el sistema.

- **URL:** `/api/usuarios`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_usuario": 1,
    "nombre": "Juan Pérez",
    "edad": 25,
    "rol": "Deportista",
    "peso": 70.5,
    "altura": 1.75,
    "deporte": "Fútbol",
    "correo": "juan@example.com"
  }
]
```

---

## Obtener Usuario por ID

Obtiene la información de un usuario específico.

- **URL:** `/api/usuarios/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del usuario |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_usuario": 1,
  "nombre": "Juan Pérez",
  "edad": 25,
  "rol": "Deportista",
  "peso": 70.5,
  "altura": 1.75,
  "deporte": "Fútbol",
  "correo": "juan@example.com"
}
```

### Respuestas de Error

- **Código:** 400 Bad Request

```json
{
  "msg": "ID inválido"
}
```

- **Código:** 404 Not Found

```json
{
  "msg": "Usuario no encontrado"
}
```

---

## Crear Usuario (Registro)

Crea un nuevo usuario en el sistema. La contraseña se hashea automáticamente con bcrypt.

- **URL:** `/api/usuarios`
- **Método:** `POST`
- **Autenticación:** No requerida

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | String | Nombre completo del usuario |
| `edad` | Integer | Edad del usuario |
| `rol` | String | Rol: Deportista, Entrenador o Administrador |
| `peso` | Decimal | Peso en kilogramos |
| `altura` | Decimal | Altura en metros |
| `deporte` | String | Deporte que practica |
| `correo` | String | Email del usuario (único) |
| `contrasena` | String | Contraseña (mínimo 8 caracteres) |

**Ejemplo:**

```json
{
  "nombre": "Carlos Ruiz",
  "edad": 28,
  "rol": "Deportista",
  "peso": 75.0,
  "altura": 1.80,
  "deporte": "Baloncesto",
  "correo": "carlos@example.com",
  "contrasena": "password123"
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Usuario creado correctamente",
  "id": 3
}
```

### Respuestas de Error

- **Código:** 400 Bad Request

```json
{
  "msg": "Correo inválido"
}
```

O

```json
{
  "msg": "Contraseña demasiado corta"
}
```

O

```json
{
  "msg": "Rol inválido. Usa: Deportista, Entrenador o Administrador."
}
```

---

## Iniciar Sesión (Login)

Autentica un usuario y genera un token JWT válido por 1 hora.

- **URL:** `/api/usuarios/login`
- **Método:** `POST`
- **Autenticación:** No requerida

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `correo` | String | Correo electrónico del usuario |
| `contrasena` | String | Contraseña del usuario |

**Ejemplo:**

```json
{
  "correo": "carlos@example.com",
  "contrasena": "password123"
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Login exitoso",
  "usuario": {
    "id": 3,
    "nombre": "Carlos Ruiz",
    "correo": "carlos@example.com",
    "rol": "Deportista"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Respuestas de Error

- **Código:** 400 Bad Request

```json
{
  "msg": "Faltan credenciales"
}
```

- **Código:** 401 Unauthorized

```json
{
  "msg": "Correo o contraseña incorrectos"
}
```

---

## Actualizar Usuario

Actualiza la información de un usuario existente.

- **URL:** `/api/usuarios/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del usuario a actualizar |

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | String | Nombre completo |
| `edad` | Integer | Edad |
| `rol` | String | Rol del usuario |
| `peso` | Decimal | Peso en kg |
| `altura` | Decimal | Altura en metros |
| `deporte` | String | Deporte |
| `correo` | String | Email |
| `contrasena` | String | Contraseña (opcional) |

**Ejemplo:**

```json
{
  "nombre": "Carlos Ruiz Actualizado",
  "edad": 29,
  "rol": "Deportista",
  "peso": 76.0,
  "altura": 1.80,
  "deporte": "Baloncesto",
  "correo": "carlos@example.com"
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Usuario actualizado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Usuario no encontrado para actualizar"
}
```

---

## Eliminar Usuario

Elimina un usuario del sistema y todos sus tokens asociados.

- **URL:** `/api/usuarios/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del usuario a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Usuario eliminado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Usuario no encontrado"
}
```

---

## Notas de Seguridad

- **Contraseñas:** Hasheadas con bcrypt (factor 12)
- **Tokens:** JWT firmados con secret key, expiran en 1 hora
- **Validación:** Sanitización de inputs para prevenir inyecciones
- **Email:** Validación de formato con validator.js
- **Roles:** Solo acepta: Deportista, Entrenador, Administrador

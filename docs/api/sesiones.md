---
id: sesiones
title: Sesiones API
sidebar_label: Sesiones
---

# API de Sesiones

Gestión de sesiones de entrenamiento deportivo.

## Obtener Todas las Sesiones

Obtiene una lista de todas las sesiones de entrenamiento.

- **URL:** `/api/sesiones`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_sesion": 1,
    "id_usuario": 2,
    "duracion": 90,
    "esfuerzo": "Alto",
    "clima": "Soleado",
    "temperatura_ambiente": 25.5,
    "fecha": "2023-10-27"
  }
]
```

---

## Obtener Sesión por ID

Obtiene una sesión específica por su ID.

- **URL:** `/api/sesiones/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la sesión |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_sesion": 1,
  "id_usuario": 2,
  "duracion": 90,
  "esfuerzo": "Alto",
  "clima": "Soleado",
  "temperatura_ambiente": 25.5,
  "fecha": "2023-10-27"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Sesion no encontrada"
}
```

---

## Crear Sesión

Crea una nueva sesión de entrenamiento.

- **URL:** `/api/sesiones`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `id_usuario` | Integer | ID del usuario/deportista |
| `duracion` | Integer | Duración en minutos |
| `esfuerzo` | String | Nivel de esfuerzo (Bajo, Medio, Alto, Máximo) |
| `clima` | String | Condiciones climáticas |
| `temperatura_ambiente` | Decimal | Temperatura en grados Celsius |
| `fecha` | Date | Fecha de la sesión |

**Ejemplo:**

```json
{
  "id_usuario": 2,
  "duracion": 120,
  "esfuerzo": "Máximo",
  "clima": "Lluvioso",
  "temperatura_ambiente": 15.0,
  "fecha": "2023-10-28"
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Sesion creada correctamente",
  "id": 3
}
```

---

## Actualizar Sesión

Actualiza una sesión existente.

- **URL:** `/api/sesiones/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la sesión a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "id_usuario": 2,
  "duracion": 110,
  "esfuerzo": "Alto",
  "clima": "Lluvioso",
  "temperatura_ambiente": 15.0,
  "fecha": "2023-10-28"
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Sesion actualizada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Sesion no encontrada"
}
```

---

## Eliminar Sesión

Elimina una sesión del sistema.

- **URL:** `/api/sesiones/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la sesión a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Sesion eliminada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Sesion no encontrada"
}
```

---

## Niveles de Esfuerzo

- **Bajo:** Actividad ligera, recuperación
- **Medio:** Entrenamiento moderado
- **Alto:** Entrenamiento intenso
- **Máximo:** Esfuerzo máximo, competición

## Condiciones Climáticas Comunes

- Soleado
- Nublado
- Lluvioso
- Ventoso
- Caluroso
- Frío

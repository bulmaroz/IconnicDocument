---
id: sensores
title: Sensores API
sidebar_label: Sensores
---

# API de Sensores

Gestión de sensores del sistema. Incluye endpoint especial para lectura de datos BPM desde archivo JSON.

## Obtener Datos BPM (Endpoint Especial)

Lee datos de frecuencia cardíaca desde un archivo JSON externo.

- **URL:** `/api/sensores/bpm`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "timestamp": "2023-10-27T10:00:00Z",
  "bpm": 75,
  "usuario_id": 1,
  "sensor_id": 1
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Archivo JSON no encontrado"
}
```

---

## Obtener Todos los Sensores

Obtiene una lista de todos los sensores registrados.

- **URL:** `/api/sensores`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_sensor": 1,
    "tipo_sensor": "Sensor fijo",
    "ubicacion": "Cancha Principal",
    "estado": "Activo",
    "id_usuario": 2,
    "id_zona": 1
  }
]
```

---

## Obtener Sensor por ID

Obtiene un sensor específico por su ID.

- **URL:** `/api/sensores/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del sensor |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_sensor": 1,
  "tipo_sensor": "Sensor fijo",
  "ubicacion": "Cancha Principal",
  "estado": "Activo",
  "id_usuario": 2,
  "id_zona": 1
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Sensor no encontrado"
}
```

---

## Crear Sensor

Crea un nuevo sensor en el sistema.

- **URL:** `/api/sensores`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `ubicacion` | String | Ubicación del sensor |
| `estado` | String | Estado del sensor (Activo/Inactivo) |
| `id_usuario` | Integer | ID del usuario asociado |

**Nota:** Los campos tipo_sensor e id_zona se asignan automáticamente.

**Ejemplo:**

```json
{
  "ubicacion": "Pista de Atletismo",
  "estado": "Activo",
  "id_usuario": 4
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Sensor creado correctamente",
  "id": 3
}
```

---

## Actualizar Sensor

Actualiza un sensor existente.

- **URL:** `/api/sensores/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del sensor a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "ubicacion": "Pista de Atletismo - Sector Norte",
  "estado": "Inactivo",
  "id_usuario": 4
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Sensor actualizado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Sensor no encontrado"
}
```

---

## Eliminar Sensor

Elimina un sensor del sistema.

- **URL:** `/api/sensores/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del sensor a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Sensor eliminado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Sensor no encontrado"
}
```

---

## Estados del Sensor

- **Activo:** Sensor funcionando y enviando datos
- **Inactivo:** Sensor deshabilitado temporalmente
- **Mantenimiento:** Sensor en proceso de mantenimiento
- **Error:** Sensor con falla técnica

## Notas Importantes

- Todos los sensores son de tipo "Sensor fijo" por defecto
- Todos los sensores se asignan a la zona deportiva con ID 1
- El endpoint /bpm lee datos de un archivo JSON externo

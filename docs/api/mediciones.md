---
id: mediciones
title: Mediciones API
sidebar_label: Mediciones
---

# API de Mediciones

Gestión de mediciones de sensores (hidratación, temperatura corporal, frecuencia cardíaca).

## Obtener Todas las Mediciones

Obtiene una lista de todas las mediciones registradas.

- **URL:** `/api/mediciones`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_medicion": 1,
    "id_sensor": 1,
    "hidratacion": 85.5,
    "temperatura": 36.8,
    "frecuencia_cardiaca": 72,
    "fecha_hora": "2023-10-27T10:00:00.000Z"
  }
]
```

---

## Obtener Medición por ID

Obtiene una medición específica por su ID.

- **URL:** `/api/mediciones/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la medición |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_medicion": 1,
  "id_sensor": 1,
  "hidratacion": 85.5,
  "temperatura": 36.8,
  "frecuencia_cardiaca": 72,
  "fecha_hora": "2023-10-27T10:00:00.000Z"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Medicion no encontrada"
}
```

---

## Crear Medición

Registra una nueva medición de sensor.

- **URL:** `/api/mediciones`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `id_sensor` | Integer | ID del sensor que realizó la medición |
| `hidratacion` | Decimal | Nivel de hidratación en porcentaje |
| `temperatura` | Decimal | Temperatura corporal en grados Celsius |
| `frecuencia_cardiaca` | Integer | Frecuencia cardíaca en BPM |
| `fecha_hora` | DateTime | Fecha y hora de la medición |

**Ejemplo:**

```json
{
  "id_sensor": 1,
  "hidratacion": 82.0,
  "temperatura": 37.0,
  "frecuencia_cardiaca": 88,
  "fecha_hora": "2023-10-27T10:30:00"
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Medicion creada correctamente",
  "id": 3
}
```

---

## Actualizar Medición

Actualiza una medición existente.

- **URL:** `/api/mediciones/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la medición a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "id_sensor": 1,
  "hidratacion": 83.0,
  "temperatura": 36.9,
  "frecuencia_cardiaca": 85,
  "fecha_hora": "2023-10-27T10:30:00"
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Medicion actualizada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Medicion no encontrada"
}
```

---

## Eliminar Medición

Elimina una medición del sistema.

- **URL:** `/api/mediciones/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la medición a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Medicion eliminada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Medicion no encontrada"
}
```

---

## Rangos de Valores Normales

### Hidratación
- **Óptimo:** 80-100%
- **Aceptable:** 60-79%
- **Bajo:** Menos de 60%

### Temperatura Corporal
- **Normal:** 36.1-37.2°C
- **Febrícula:** 37.3-38.0°C
- **Fiebre:** Mayor a 38.0°C

### Frecuencia Cardíaca (en reposo)
- **Atletas:** 40-60 BPM
- **Adultos:** 60-100 BPM
- **Niños:** 70-120 BPM

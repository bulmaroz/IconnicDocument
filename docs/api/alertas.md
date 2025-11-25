---
id: alertas
title: Alertas API
sidebar_label: Alertas
---

# API de Alertas

Gestión de alertas de salud y seguridad generadas por el sistema o usuarios.

## Obtener Todas las Alertas

Obtiene una lista de todas las alertas del sistema.

- **URL:** `/api/alertas`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_alerta": 1,
    "id_usuario": 2,
    "tipo_alerta": "Hidratación",
    "nivel_riesgo": "Alto",
    "mensaje": "Nivel de hidratación crítico",
    "fecha_hora": "2023-10-27T10:00:00.000Z"
  }
]
```

---

## Obtener Alerta por ID

Obtiene una alerta específica por su ID.

- **URL:** `/api/alertas/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la alerta |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_alerta": 1,
  "id_usuario": 2,
  "tipo_alerta": "Hidratación",
  "nivel_riesgo": "Alto",
  "mensaje": "Nivel de hidratación crítico",
  "fecha_hora": "2023-10-27T10:00:00.000Z"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Alerta no encontrada"
}
```

---

## Crear Alerta

Crea una nueva alerta en el sistema.

- **URL:** `/api/alertas`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `id_usuario` | Integer | ID del usuario asociado |
| `tipo_alerta` | String | Tipo de alerta (Hidratación, Temperatura, etc.) |
| `nivel_riesgo` | String | Nivel de riesgo (Alto, Medio, Bajo) |
| `mensaje` | String | Mensaje descriptivo |
| `fecha_hora` | DateTime | Fecha y hora de la alerta |

**Ejemplo:**

```json
{
  "id_usuario": 2,
  "tipo_alerta": "Frecuencia Cardíaca",
  "nivel_riesgo": "Alto",
  "mensaje": "Frecuencia cardíaca por encima del umbral seguro",
  "fecha_hora": "2023-10-27T14:00:00"
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Alerta creada correctamente",
  "id": 3
}
```

---

## Actualizar Alerta

Actualiza una alerta existente.

- **URL:** `/api/alertas/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la alerta a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "tipo_alerta": "Frecuencia Cardíaca",
  "nivel_riesgo": "Medio",
  "mensaje": "Frecuencia cardíaca normalizada",
  "fecha_hora": "2023-10-27T15:00:00"
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Alerta actualizada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Alerta no encontrada para actualizar"
}
```

---

## Eliminar Alerta

Elimina una alerta del sistema.

- **URL:** `/api/alertas/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la alerta a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Alerta eliminada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Alerta no encontrada para eliminar"
}
```

---

## Tipos de Alerta Comunes

- **Hidratación:** Niveles de hidratación bajos o críticos
- **Temperatura:** Temperatura corporal anormal
- **Frecuencia Cardíaca:** Ritmo cardíaco fuera de rango
- **Fatiga:** Niveles de fatiga elevados

## Niveles de Riesgo

- **Alto:** Requiere atención inmediata
- **Medio:** Monitoreo recomendado
- **Bajo:** Informativo

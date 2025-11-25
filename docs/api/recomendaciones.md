---
id: recomendaciones
title: Recomendaciones API
sidebar_label: Recomendaciones
---

# API de Recomendaciones

Gestión de recomendaciones personalizadas basadas en condiciones deportivas y climáticas.

## Obtener Todas las Recomendaciones

Obtiene una lista de todas las recomendaciones.

- **URL:** `/api/recomendaciones`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_recomendacion": 1,
    "id_usuario": 2,
    "tipo_deporte": "Fútbol",
    "clima": "Caluroso",
    "esfuerzo": "Alto",
    "mensaje": "Aumentar hidratación. Llevar al menos 1L de agua."
  }
]
```

---

## Obtener Recomendación por ID

Obtiene una recomendación específica por su ID.

- **URL:** `/api/recomendaciones/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la recomendación |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_recomendacion": 1,
  "id_usuario": 2,
  "tipo_deporte": "Fútbol",
  "clima": "Caluroso",
  "esfuerzo": "Alto",
  "mensaje": "Aumentar hidratación. Llevar al menos 1L de agua."
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Recomendacion no encontrada"
}
```

---

## Crear Recomendación

Crea una nueva recomendación.

- **URL:** `/api/recomendaciones`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `id_usuario` | Integer | ID del usuario destinatario |
| `tipo_deporte` | String | Tipo de deporte |
| `clima` | String | Condiciones climáticas |
| `esfuerzo` | String | Nivel de esfuerzo previsto |
| `mensaje` | String | Mensaje de recomendación |

**Ejemplo:**

```json
{
  "id_usuario": 4,
  "tipo_deporte": "Baloncesto",
  "clima": "Frío",
  "esfuerzo": "Máximo",
  "mensaje": "Realizar calentamiento prolongado. Usar ropa térmica."
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Recomendacion creada correctamente",
  "id": 3
}
```

---

## Actualizar Recomendación

Actualiza una recomendación existente.

- **URL:** `/api/recomendaciones/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la recomendación a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "id_usuario": 4,
  "tipo_deporte": "Baloncesto",
  "clima": "Templado",
  "esfuerzo": "Alto",
  "mensaje": "Condiciones mejoradas. Mantener hidratación regular."
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Recomendacion actualizada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Recomendacion no encontrada"
}
```

---

## Eliminar Recomendación

Elimina una recomendación del sistema.

- **URL:** `/api/recomendaciones/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la recomendación a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Recomendacion eliminada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Recomendacion no encontrada"
}
```

---

## Tipos de Deporte Comunes

- Fútbol
- Baloncesto
- Natación
- Atletismo
- Ciclismo
- Tenis

## Recomendaciones por Clima

### Caluroso
- Aumentar frecuencia de hidratación
- Usar protector solar
- Evitar horas de máximo calor

### Frío
- Calentamiento prolongado
- Ropa térmica en capas
- Precaución con lesiones musculares

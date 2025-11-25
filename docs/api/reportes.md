---
id: reportes
title: Reportes API
sidebar_label: Reportes
---

# API de Reportes

Gestión de reportes generados por el sistema (PDF, Excel, etc.).

## Obtener Todos los Reportes

Obtiene una lista de todos los reportes generados.

- **URL:** `/api/reportes`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_reporte": 1,
    "id_usuario": 2,
    "tipo": "Rendimiento",
    "ruta_archivo": "/reportes/rendimiento_usuario2_2023-10.pdf",
    "fecha_generacion": "2023-10-27T10:00:00.000Z"
  }
]
```

---

## Obtener Reporte por ID

Obtiene un reporte específico por su ID.

- **URL:** `/api/reportes/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del reporte |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_reporte": 1,
  "id_usuario": 2,
  "tipo": "Rendimiento",
  "ruta_archivo": "/reportes/rendimiento_usuario2_2023-10.pdf",
  "fecha_generacion": "2023-10-27T10:00:00.000Z"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Reporte no encontrado"
}
```

---

## Crear Reporte

Crea un nuevo reporte en el sistema.

- **URL:** `/api/reportes`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `id_usuario` | Integer | ID del usuario solicitante |
| `tipo` | String | Tipo de reporte (Rendimiento, Salud, Asistencia) |
| `ruta_archivo` | String | Ruta del archivo generado |
| `fecha_generacion` | DateTime | Fecha y hora de generación |

**Ejemplo:**

```json
{
  "id_usuario": 4,
  "tipo": "Asistencia",
  "ruta_archivo": "/reportes/asistencia_usuario4_2023-10.xlsx",
  "fecha_generacion": "2023-10-28T09:00:00"
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Reporte creado correctamente",
  "id": 3
}
```

---

## Actualizar Reporte

Actualiza un reporte existente.

- **URL:** `/api/reportes/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del reporte a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "id_usuario": 4,
  "tipo": "Asistencia",
  "ruta_archivo": "/reportes/asistencia_usuario4_2023-10_v2.xlsx",
  "fecha_generacion": "2023-10-28T10:00:00"
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Reporte actualizado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Reporte no encontrado"
}
```

---

## Eliminar Reporte

Elimina un reporte del sistema.

- **URL:** `/api/reportes/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del reporte a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Reporte eliminado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Reporte no encontrado"
}
```

---

## Tipos de Reporte

### Rendimiento
- Estadísticas de entrenamiento
- Progreso del deportista
- Métricas de rendimiento

### Salud
- Historial de mediciones
- Alertas generadas
- Tendencias de salud

### Asistencia
- Registro de sesiones
- Porcentaje de asistencia
- Calendario de entrenamientos

## Formatos Soportados

- **PDF:** Reportes formales y presentaciones
- **Excel (.xlsx):** Datos tabulares y análisis
- **CSV:** Exportación de datos brutos

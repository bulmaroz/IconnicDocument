---
id: zonas-deportivas
title: Zonas Deportivas API
sidebar_label: Zonas Deportivas
---

# API de Zonas Deportivas

Gestión de zonas e instalaciones deportivas.

## Obtener Todas las Zonas Deportivas

Obtiene una lista de todas las zonas deportivas.

- **URL:** `/api/zonasdeportivas`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_zona": 1,
    "nombre_zona": "Cancha Principal",
    "ubicacion": "Sector Norte",
    "capacidad": 500
  }
]
```

---

## Obtener Zona Deportiva por ID

Obtiene una zona deportiva específica por su ID.

- **URL:** `/api/zonasdeportivas/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la zona deportiva |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_zona": 1,
  "nombre_zona": "Cancha Principal",
  "ubicacion": "Sector Norte",
  "capacidad": 500
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Zona deportiva no encontrada"
}
```

---

## Crear Zona Deportiva

Crea una nueva zona deportiva.

- **URL:** `/api/zonasdeportivas`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre_zona` | String | Nombre de la zona deportiva |
| `ubicacion` | String | Ubicación física |
| `capacidad` | Integer | Capacidad máxima de personas |

**Ejemplo:**

```json
{
  "nombre_zona": "Piscina Olímpica",
  "ubicacion": "Sector Oeste",
  "capacidad": 150
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Zona deportiva creada correctamente",
  "id": 4
}
```

---

## Actualizar Zona Deportiva

Actualiza una zona deportiva existente.

- **URL:** `/api/zonasdeportivas/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la zona a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "nombre_zona": "Piscina Olímpica Renovada",
  "ubicacion": "Sector Oeste - Edificio C",
  "capacidad": 200
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Zona deportiva actualizada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Zona deportiva no encontrada para actualizar"
}
```

---

## Eliminar Zona Deportiva

Elimina una zona deportiva del sistema.

- **URL:** `/api/zonasdeportivas/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID de la zona a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Zona deportiva eliminada correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Zona deportiva no encontrada para eliminar"
}
```

- **Código:** 500 Internal Server Error

```json
{
  "msg": "Error al eliminar la zona deportiva (Puede tener dependencias)"
}
```

**Nota:** Una zona deportiva no puede eliminarse si tiene sensores asociados u otras dependencias.

---

## Tipos de Zonas Deportivas

### Instalaciones Cubiertas
- Gimnasios
- Piscinas techadas
- Canchas bajo techo
- Salas de entrenamiento

### Instalaciones al Aire Libre
- Canchas de fútbol
- Pistas de atletismo
- Canchas de tenis
- Áreas de ejercicio

## Consideraciones de Capacidad

- **Pequeña:** 1-50 personas (salas de entrenamiento)
- **Mediana:** 51-200 personas (gimnasios, piscinas)
- **Grande:** 201-500 personas (canchas principales)
- **Muy Grande:** 500+ personas (estadios)

## Notas Importantes

- Las zonas deportivas pueden tener sensores asociados
- Verificar dependencias antes de eliminar una zona
- Respetar límites de capacidad para seguridad

---
id: protocolos
title: Protocolos API
sidebar_label: Protocolos
---

# API de Protocolos

Gestión de protocolos de seguridad y procedimientos deportivos.

## Obtener Todos los Protocolos

Obtiene una lista de todos los protocolos del sistema.

- **URL:** `/api/protocolos`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
[
  {
    "id_protocolo": 1,
    "nombre": "Hidratación durante ejercicio intenso",
    "descripcion": "Beber 200ml de agua cada 15 minutos",
    "nivel_importancia": "Crítico"
  }
]
```

---

## Obtener Protocolo por ID

Obtiene un protocolo específico por su ID.

- **URL:** `/api/protocolos/:id`
- **Método:** `GET`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del protocolo |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "id_protocolo": 1,
  "nombre": "Hidratación durante ejercicio intenso",
  "descripcion": "Beber 200ml de agua cada 15 minutos",
  "nivel_importancia": "Crítico"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Protocolo no encontrado"
}
```

---

## Crear Protocolo

Crea un nuevo protocolo en el sistema.

- **URL:** `/api/protocolos`
- **Método:** `POST`
- **Autenticación:** JWT Bearer Token

### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | String | Nombre del protocolo |
| `descripcion` | String | Descripción detallada |
| `nivel_importancia` | String | Crítico, Alto, Medio o Bajo |

**Ejemplo:**

```json
{
  "nombre": "Enfriamiento post-entrenamiento",
  "descripcion": "Realizar 5-10 minutos de estiramiento suave",
  "nivel_importancia": "Medio"
}
```

### Respuesta Exitosa

- **Código:** 201 Created
- **Contenido:**

```json
{
  "msg": "Protocolo creado correctamente",
  "id": 3
}
```

---

## Actualizar Protocolo

Actualiza un protocolo existente.

- **URL:** `/api/protocolos/:id`
- **Método:** `PUT`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del protocolo a actualizar |

### Cuerpo de la Solicitud (JSON)

**Ejemplo:**

```json
{
  "nombre": "Enfriamiento post-entrenamiento actualizado",
  "descripcion": "Realizar 10-15 minutos de estiramiento",
  "nivel_importancia": "Alto"
}
```

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Protocolo actualizado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Protocolo no encontrado"
}
```

---

## Eliminar Protocolo

Elimina un protocolo del sistema.

- **URL:** `/api/protocolos/:id`
- **Método:** `DELETE`
- **Autenticación:** JWT Bearer Token

### Parámetros de Ruta

| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | Integer | ID del protocolo a eliminar |

### Respuesta Exitosa

- **Código:** 200 OK
- **Contenido:**

```json
{
  "msg": "Protocolo eliminado correctamente"
}
```

### Respuestas de Error

- **Código:** 404 Not Found

```json
{
  "msg": "Protocolo no encontrado"
}
```

---

## Niveles de Importancia

- **Crítico:** Debe seguirse siempre, riesgo de lesión si no se cumple
- **Alto:** Muy recomendado, impacto significativo
- **Medio:** Recomendado, mejora la experiencia
- **Bajo:** Opcional, buenas prácticas

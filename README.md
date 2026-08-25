# Actividad XP + TDD Backend

Actividad práctica de **Programación Extrema y Desarrollo Guiado por Pruebas**.

## Objetivo

Partir del primer servidor HTTP propuesto en la Unidad 1 de Backend y desarrollar un nuevo endpoint aplicando el ciclo TDD:

**Rojo → Verde → Refactor**

El servidor base incluye:

- `GET /salud`
- respuesta `404` para rutas inexistentes

El nuevo comportamiento desarrollado es:

- `GET /saludo?nombre=<nombre>`

## Stack

- TypeScript
- Node.js
- Vitest
- HTTP nativo de Node.js (sin frameworks)

---

## Desarrollo mediante TDD

### 1. Fase roja 🔴

Primero se escribió la prueba para el nuevo endpoint `GET /saludo`, antes de implementar el comportamiento.

La prueba esperaba que el endpoint:

- respondiera con código HTTP `200` cuando se envía el parámetro `nombre`;
- devolviera un cuerpo JSON con una propiedad `mensaje` conteniendo el saludo;
- respondiera con código HTTP `400` cuando **no** se envía el parámetro `nombre`.

Al ejecutar la suite por primera vez, la prueba falló porque `/saludo` todavía no existía y el servidor respondió `404` en ambos casos.

Resultado observado:

```
FAIL  src/servidor.test.ts > GET /saludo > responde 200 y devuelve un mensaje de saludo con el nombre recibido
AssertionError: expected 404 to be 200

FAIL  src/servidor.test.ts > GET /saludo > responde 400 si no se envia el parametro nombre
AssertionError: expected 404 to be 400

Test Files  1 failed (1)
     Tests  2 failed | 2 passed (4)
```

Este fallo era el resultado esperado de la fase roja: la prueba demostraba la ausencia del comportamiento que se quería construir.

---

### 2. Fase verde 🟢

Después del fallo inicial, se implementó únicamente el código necesario para responder a:

```
GET /saludo?nombre=<nombre>
```

- Si `nombre` está presente, responde `200` con `{ "mensaje": "Hola, <nombre>!" }`.
- Si `nombre` falta o está vacío, responde `400` con `{ "error": "..." }`.

Al ejecutar nuevamente la misma prueba:

```
✓ src/servidor.test.ts (4 tests) 43ms

Test Files  1 passed (1)
     Tests  4 passed (4)
```

De esta manera, el cambio mínimo convirtió la prueba roja en verde.

---

### 3. Refactor 🔵

Luego de obtener la suite en verde se revisó la implementación. No fue necesario realizar una refactorización adicional para cumplir el objetivo de la actividad, porque el código quedó simple y legible (misma estructura `if` por ruta que ya usaba `/salud`). El criterio de TDD se mantiene: cualquier mejora estructural futura debe realizarse conservando la suite en verde.

---

## Verificación manual con curl

Además de la prueba automatizada, se verificó el endpoint realizando solicitudes HTTP reales con `curl`.

Con el servidor iniciado:

```
npm run dev
```

se ejecutó desde otra terminal:

```
curl -i "http://localhost:3000/saludo?nombre=Saint"
```

Respuesta obtenida:

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"mensaje":"Hola, Saint!"}
```

Caso sin parámetro `nombre`:

```
curl -i "http://localhost:3000/saludo"
```

```
HTTP/1.1 400 Bad Request
Content-Type: application/json; charset=utf-8

{"error":"Falta el parametro \"nombre\""}
```

Esto permite comprobar tanto el comportamiento funcional del endpoint como elementos del intercambio HTTP: código de estado, encabezados y cuerpo JSON.

### Verificación equivalente con Postman

1. Crear una nueva request `GET`.
2. URL: `http://localhost:3000/saludo?nombre=Saint`.
3. Enviar y verificar: código `200`, cuerpo `{"mensaje":"Hola, Saint!"}`.
4. Quitar el parámetro `nombre` y reenviar: código `400`.

---

## Endpoints disponibles

| Método         | Ruta                    | Resultado                                          |
| -------------- | ----------------------- | --------------------------------------------------- |
| `GET`          | `/salud`                | Devuelve el estado del servidor y una fecha ISO      |
| `GET`          | `/saludo?nombre=X`      | Devuelve un saludo personalizado (`400` si falta X)  |
| cualquier otro | ruta inexistente        | Devuelve `404` con un mensaje JSON                   |

Ejemplo de `GET /salud`:

```
{
  "estado": "ok",
  "fecha": "2026-08-25T00:31:38.872Z"
}
```

Ejemplo de ruta inexistente:

```
{
  "error": "Recurso no encontrado"
}
```

---

## Cómo ejecutar el proyecto

Instalar dependencias:

```
npm install
```

Ejecutar las pruebas:

```
npm test
```

Levantar el servidor:

```
npm run dev
```

El servidor queda disponible en:

```
http://localhost:3000
```

---

## Evidencia del ciclo

```
Prueba escrita primero (GET /saludo)
        ↓
404 / tests fallando 🔴
        ↓
Implementación mínima de GET /saludo
        ↓
Tests pasando 🟢
        ↓
Verificación mediante curl / Postman ✅
```

La intención es que el historial permita reconstruir el proceso y no mostrar solamente el resultado final.

## Conclusión

La actividad permitió aplicar TDD sobre un servidor HTTP básico. El comportamiento de `GET /saludo` fue definido primero mediante pruebas automatizadas (caso exitoso y caso de error), luego se implementó el mínimo código necesario para satisfacerlas y finalmente se verificó el endpoint mediante solicitudes HTTP reales con curl y Postman.

La prueba no se utilizó únicamente para comprobar código terminado, sino como guía para desarrollar el nuevo comportamiento — coherente con el valor de **feedback** temprano y la práctica de **TDD** dentro de XP.

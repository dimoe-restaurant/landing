---
type: skill
name: entregar
description: Flujo de desarrollo de la landing. Úsalo cuando se pida una funcionalidad, un arreglo o un cambio; verifica y despacha las revisiones antes del PR sin que se pidan.
tags: [workflow, quality-gate]
---

# /entregar

## 1. Decir qué es

Una línea: tipo (funcionalidad nueva, arreglar un error, cambio chico o
investigar antes de decidir), pasos y riesgo. **Sensible**: rutas de
`app/api/`, secretos, dependencias, CI, middleware, `next.config`, hooks y
reglas, o una llamada a un servicio pagado. El resto es Normal.

## 2. Implementar

- Preguntar solo lo que el código no resuelve y cambia el resultado.
- Leer antes `.claude/rules/typescript.md`, `security.md` y `tests.md`; con
  pantalla, `content-and-design.md`.
- Rama desde `origin/dev`. Solo lo pedido; lo adyacente va como issue.
- Arreglo: reproducir primero, atacar la causa y buscar el mismo patrón en el
  resto del repo.
- Investigar: tabla de opciones, una recomendación y parar.

## 3. Antes del PR

1. `pnpm tsc --noEmit`, `pnpm build`, `pnpm test:e2e`. Descartar lo que Next
   reescribe (`next-env.d.ts`).
2. Pantalla cambiada: recorrerla en celular y escritorio, capturas y mirarlas.
3. Revisiones, en paralelo, pasando criterios, ruta del diff y archivos tocados:

   | Diff | Agentes |
   |---|---|
   | Solo texto o docs | ninguno |
   | Normal | `review-codigo` |
   | Toca pantallas | además `review-ux` |
   | Sensible | además `review-seguridad` |

4. Alta se corrige; media se corrige o va a issue; baja se anota.

## 4. PR

Título `tipo(scope): descripción`. Cuerpo con la plantilla: qué cambia en lenguaje
llano, por qué, qué se verificó y qué no. Esperar CI. **No mergear** sin orden
explícita; tras un merge, `node scripts/smoke-deploy.mjs`.

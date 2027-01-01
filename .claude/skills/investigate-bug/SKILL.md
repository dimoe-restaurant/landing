---
type: skill
name: investigate-bug
description: Investigar un error o comportamiento inesperado hasta la causa raíz. Úsalo cuando algo falla y no está claro por qué.
tags: [workflow, debugging]
---

# /investigate-bug

1. Juntar el error completo (consola, `gh run view --log-failed`, logs de Vercel).
2. Reproducirlo. Si solo pasa desplegado, comparar con `pnpm build && pnpm start`.
3. Causa raíz con evidencia, no el síntoma. Decir qué es hipótesis.
4. Test que falle, fix mínimo y seguir con `/entregar`.

Tras tres intentos sin causa: reportar lo descartado y parar.

---
type: rule
name: tests
description: Qué probar y qué gate exige un PR
tags: [testing]
---

# Tests

Gate: `pnpm tsc --noEmit`, `pnpm build` y `pnpm test:e2e` (Playwright). CI corre
tsc y Playwright en cada PR.

- Specs en `tests/e2e/`, headless, puerto 39847 (`PLAYWRIGHT_E2E_PORT`).
- Cada test independiente, sin estado compartido.
- Por cambio: camino feliz y un caso de error o borde.
- Mockear solo servicios externos (Places, Turnstile, correo, Notion).
- Un test nuevo se ve fallar antes del arreglo.
- En formularios, `pressSequentially` y no `fill` cuando importa el tecleo.
- Un test verde no prueba que la pantalla se vea bien: mirar capturas en celular
  y escritorio.
- Lo que no se verificó se declara en el PR.

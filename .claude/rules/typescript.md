---
type: rule
name: typescript
description: Convenciones TypeScript y Next.js de este repo
tags: [code-style, typescript]
---

# TypeScript / Next.js

- Estricto, sin `any` (usar `unknown` y narrowing). Sin enums.
- Server components por defecto; `'use client'` solo con interactividad.
- Validar toda entrada en los route handlers de `app/api/`.
- Texto visible en `messages/es.json` y `messages/en.json`, las dos.
- La solución más simple; sin abstracciones para casos hipotéticos.
- Comentarios solo para el porqué no obvio. Sin `console.log` de debug.

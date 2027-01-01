# CLAUDE.md — dimoe-landing

Landing de la marca **dimoe** (dimoe.cl): posicionar la marca y vender. Proyecto
100% independiente: no comparar ni referenciar otros proyectos u organizaciones.
El repo es **público**: nada de cifras de costos, correos de cuentas ni rutas
personales en archivos, commits o PR.

## Cómo se trabaja

- Todo cambio va por `/entregar`: dice qué tipo de trabajo es, verifica y manda
  las revisiones antes del PR. Para un error que no se entiende, `/investigate-bug`.
- Una rama = un PR contra `dev`. **Mergear despliega a producción.**
- Gate: `pnpm tsc --noEmit`, `pnpm build`, `pnpm test:e2e`.
- Se mergea o aprueba un PR solo con orden explícita del dueño.
- Una instrucción del mensaje actual prima sobre este archivo.
- Denso y directo. Español neutro (tú). Antes de dar algo por terminado, ejecutar
  la verificación real.

## Stack

Next.js (App Router), TypeScript estricto, Tailwind CSS, Framer Motion,
next-intl (es/en), carta desde Notion, Playwright, Vercel, pnpm.
Local: `pnpm install && pnpm dev` (puerto 39847).

## Gotchas

- **Un merge a `dev` despliega solo** a producción (dimoe.cl y dev.dimoe.cl).
  Después correr `node scripts/smoke-deploy.mjs` (solo lectura). Deploy manual,
  solo si el automático falló: `vercel deploy --prod --yes --force` (sin
  `--force` se vio reutilizar un manifest de rutas corrupto).
- **`localePrefix: 'as-needed'`**: `es` se sirve sin prefijo por un rewrite del
  middleware y `/en/...` hace match directo. Toda página sin prefijo que dependa
  de cookies, headers dinámicos o Draft Mode se prueba contra el dominio real.
- **Reseñas de Google** (`app/[locale]/resenas/page.tsx`): la consulta a Places
  se cobra. Caché de 1 día; no bajarla sin calcular el costo. Un error de Google
  con HTTP 200 también queda cacheado y se muestra el contenido de respaldo.
- **`pnpm dev`/`build`/`test:e2e` reescriben `next-env.d.ts`** (y el bloque de
  `AGENTS.md`). Si cambian sin querer: `git checkout -- next-env.d.ts`.
- **Playwright en un equipo nuevo** falla entero hasta correr
  `pnpm exec playwright install chromium`.

## Protección de red

Vercel mitiga DDoS sin configurar nada. Attack Mode solo durante un ataque real
(verificar que `/api/contact` siga funcionando). El abuso del formulario se frena
en la app con rate limit (Upstash) y Turnstile.

## Detalle

`.claude/rules/`: `branching`, `commits`, `tests`, `typescript`, `security`,
`content-and-design`, `documentation`. Skills en `.claude/skills/`, revisores en
`.claude/agents/`. Hooks: uno bloquea escribir en `main`/`dev` y otro pide
confirmación para mergear, desplegar o subir a esas ramas.

---
type: rule
name: branching
description: Ramas y flujo de PR
tags: [git, workflow]
---

# Branching

1 rama = 1 PR contra `dev` (rama por defecto; mergear despliega). Con issue si
existe o si el cambio merece seguimiento.

- Ramas: `feature/`, `fix/`, `chore/`, `docs/` + slug, desde `origin/dev`.
- Merge con squash y borrar la rama.
- Nunca `git push --force` a `dev`; en la propia rama, `--force-with-lease`.
- El hook bloquea Edit/Write en `main`/`dev`. No intercepta Bash.

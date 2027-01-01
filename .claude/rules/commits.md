---
type: rule
name: commits
description: Convención de mensajes de commit
tags: [git, workflow]
---

# Commits

Conventional Commits: `tipo(scope): descripción`, con el porqué en el cuerpo.
Tipos: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `perf`, `build`, `ci`.

- Nunca `--no-verify`.
- Atómicos: cada commit se puede revertir solo.
- Revisar `git status` antes de agregar; nada de `.env*` ni archivos generados.

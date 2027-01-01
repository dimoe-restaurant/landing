---
type: rule
name: security
description: Secretos, rutas y dependencias
tags: [security]
---

# Security

- Secretos solo en variables de entorno no versionadas. Lo `NEXT_PUBLIC_` llega
  al navegador: nunca ahí una clave de servidor.
- Toda ruta de `app/api/` que publica, deshace, previsualiza o revalida exige su
  secreto en el propio handler.
- Formularios públicos: validación, rate limit y Turnstile.
- Claves de APIs pagadas: restringidas por API, con tope diario de cuota. Toda
  llamada pagada tiene caché y se piensa qué pasa si la visita un robot.
- Nunca deshabilitar la verificación TLS.

// PreToolUse de Bash: pide confirmación antes de mergear, desplegar o subir a
// ramas protegidas, y bloquea aprobar un PR. Ante la duda pregunta.
import { pathToFileURL } from "node:url"

const REGLAS = [
  ["deny", "aprobar un PR es solo del dueño", /^gh\b.*(\breview\b.*(--approve\b|\s-a\b)|\bapi\b.*APPROVE)/],
  ["ask", "mergea, cierra o borra en GitHub", /^gh\b.*\b(pr|issue|repo|release)\b.*\b(merge|close|delete)\b/],
  ["ask", "llama a la API de GitHub con escritura", /^gh\s+api\b.*(\s-X\s*(?!GET)|\s-[fF]\s|--method\s+(?!GET))/],
  ["ask", "sube a una rama protegida, fuerza o borra", /^git\b.*\bpush\b.*(\s|:|\/)(main|master|dev|HEAD)(\s|$)|^git\b.*\bpush\b.*(\s-f\b|--force|--delete|--mirror|--all|\s:)/],
  ["ask", "push sin indicar la rama", /^git\s+push(\s+-\S+)*(\s+origin)?\s*$/],
  ["ask", "commit o push sin hooks", /^git\b.*\b(commit|push)\b.*--no-verify/],
  ["ask", "despliega", /^(npx\s+)?vercel\b.*(--prod\b|\bdeploy\b|\bpromote\b|\brollback\b|\bredeploy\b)/],
]

// El texto de un mensaje o cuerpo de PR no es un comando.
const sinTextos = (c) =>
  c
    .replace(/\\\r?\n/g, " ")
    .replace(/"(?:\\.|[^"\\])*"|'[^']*'/g, "_")

export function decidir(comando) {
  let pregunta = null
  for (const trozo of sinTextos(comando).split(/&&|\|\||[;\n|]/)) {
    const segmento = trozo.trim().replace(/^[({]\s*/, "").replace(/^(\w+=\S*\s+)+/, "")
    for (const [decision, razon, patron] of REGLAS) {
      if (!patron.test(segmento)) continue
      if (decision === "deny") return { decision, razon }
      pregunta ??= { decision, razon }
    }
  }
  return pregunta
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  let entrada = ""
  for await (const trozo of process.stdin) entrada += trozo
  const r = decidir(JSON.parse(entrada).tool_input?.command ?? "")
  if (r)
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: r.decision,
          permissionDecisionReason: r.razon,
        },
      }),
    )
}

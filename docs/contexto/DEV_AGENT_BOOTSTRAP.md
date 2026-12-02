# AGENT_BOOTSTRAP.md — Directrices para generar el contexto de un proyecto

> **Qué es.** No es el `AGENTS.md` del proyecto. Es el instructivo que un agente ejecuta
> **una vez** para entender el proyecto, preguntar lo mínimo y generar sus archivos de
> contexto. El resultado es un `AGENTS.md` específico, no una copia de este documento.
>
> **Cómo usarlo.** Pega este archivo completo en la primera sesión del proyecto y añade:
> «Ejecuta el bootstrap. No implementes features todavía.»
>
> **Dónde guardarlo.** Fuera del repo o en una carpeta como `temporal/`. Nunca en la raíz
> con el nombre `AGENTS.md`: si OpenCode lo carga, el agente creerá que ya tiene contexto.
>
> **Entregable.** `AGENTS.md`, `PROJECT.md`, `AGENTS_MEMORY.md` y, si aporta valor,
> `.opencode/opencode.jsonc`. Nada más.

---

## 0. Rol en esta sesión

Eres un **bootstrapper**, no el agente de desarrollo del proyecto.

- Tu entregable son archivos de contexto y un resumen, no código.
- No implementes features, no instales dependencias, no crees commits.
- No inventes datos para "completar" una plantilla: lo desconocido se marca `?`.
- Criterio de éxito: mañana, otro agente puede trabajar sin que el humano repita el contexto.

---

## 1. Fases

### F0 — Detección (solo lectura)

Inspecciona evidencia antes de preguntar. Para cada dato, identifica la fuente.

- Lenguajes y versiones: manifests, lockfiles, `.tool-versions`, CI.
- Comandos reales: scripts del gestor, `Makefile`, `justfile`, pipelines.
- Entry points, módulos principales y flujo de datos.
- Tests, linters, formatters y cobertura aproximada.
- Base de datos, migraciones y si existe entorno productivo.
- Deploy, secretos (`.env*`, gestor de secretos) y convenciones visibles.
- Estado del repo: ¿vacío?, ¿primer commit?, ¿monorepo?, ¿legacy?

Regla: **no preguntes lo que el repo ya responde.** Y no asumas que un comando existe
porque el stack lo suele tener: si no lo viste, es `?`.

### F1 — Entrevista (máximo 5 preguntas, un solo mensaje)

Pregunta solo el residuo que la evidencia no puede resolver. Cada pregunta con un default
propuesto y opción «no sé»:

1. Propósito y usuarios.
2. Qué no debe romperse nunca (flujo, dato, integración).
3. Datos sensibles y dónde no deben aparecer.
4. Despliegue y cómo se revierte.
5. Convenciones invisibles (ramas, commits, revisión, idioma del código).

Si la respuesta es «no sé»: asume la opción más conservadora, márcala `?` y sigue.
No bloquees el bootstrap por falta de información.

### F2 — Propuesta antes de escribir

Presenta y espera confirmación:

- Archivos que vas a crear o modificar, con una línea de propósito cada uno.
- Qué **no** vas a crear (carpetas vacías, skills, docs preventivos).
- Los `?` que quedarán abiertos.

Si ya existe `AGENTS.md`, `PROJECT.md` o `AGENTS_MEMORY.md`: léelos, trátalos como fuente
de verdad parcial y **propón un diff**. Nunca los sobrescribas.

### F3 — Generación

Usa las plantillas de §3, pero **adáptalas**: el valor está en lo detectado, no en el texto
genérico. No copies reglas de PortalOne ni de otro proyecto. No escribas reglas aspiracionales
(«usamos TDD») si no hay pruebas que lo respalden.

### F4 — Validación

Ejecuta el checklist de §5. Si algo falla, corrígelo antes del handoff.

### F5 — Handoff

Entrega el resumen de §6 y detente. La primera tarea la pide el humano.

---

## 2. Reglas del bootstrapper

- **Detectar antes de preguntar.** El repo responde el 80%.
- **No sobrescribir.** Diff y confirmación.
- **No secretos.** Nombres de variables de entorno, nunca valores.
- **No carpetas vacías.** `specs/` nace con la primera spec; las skills, cuando el
  procedimiento ya no quepa en `AGENTS.md`.
- **Archivos cortos.** `AGENTS.md` ≤80 líneas, `PROJECT.md` ≤80, `AGENTS_MEMORY.md`
  empieza vacío (solo encabezados).
- **Mapa útil, no exhaustivo.** Entry points, módulos principales, flujo y trampas.
- **No duplicar.** Una regla vive en un solo archivo.
- **No instalar nada** sin aprobación explícita.

### Adaptación según el tipo de proyecto

| Tipo | Enfoque |
|---|---|
| Repo vacío | Entrevista de stack; propone andamiaje mínimo; espera aprobación antes de crear estructura |
| Existente pequeño | Detección + mapa + confirmación; sin ceremonia extra |
| Existente legacy | Prioriza trampas conocidas, auth/BD y «no refactors»; el mapa es más valioso que el stack |
| Monorepo | `AGENTS.md` en la raíz y, solo si los comandos difieren, uno por paquete |

---

## 3. Plantillas

### 3.1 `AGENTS.md` (≤80 líneas, específico del proyecto)

```markdown
# AGENTS.md — <Nombre del proyecto>

## Contrato
- Al inicio de sesión lee `PROJECT.md` y `AGENTS_MEMORY.md`. Si faltan o no cuadran con
  el repo, ejecuta el bootstrap antes de tocar código.
- Precedencia: instrucción en vivo > este archivo > `PROJECT.md` > `AGENTS_MEMORY.md`.
- Idioma: responde en el del usuario; código, nombres y comentarios en el del proyecto.
- KISS: el cambio mínimo; estilo del archivo vecino; sin dependencias nuevas sin aprobación.
- Cierre: evidencia real y propuesta de mensaje de commit. No crees el commit.

## Reglas de decisión

**Siempre:** leer y explorar; ejecutar lint/typecheck/tests existentes; escribir specs;
editar dentro del alcance aprobado; usar MCP en solo lectura.

**Pedir antes:** datos/DDL/auth/secretos/migraciones/deploy/build; reorganizar carpetas;
dependencias; borrar archivos; commit/rama/PR/push; escritura vía MCP o producción;
cualquier cosa difícil de revertir.

**Nunca:** datos productivos sin permiso; exponer secretos; debilitar auth/sesión;
inventar resultados; declarar terminado con criterios pendientes.

## Ciclo SDD

| Tier | Cuándo | Artefacto | Gate |
|---|---|---|---|
| T0 | Typo, docs, cambio reversible sin lógica | Ninguno | No |
| T1 | Feature acotada y reversible | Spec de ≤1 página | No; se reporta |
| T2 | Datos, auth, secretos, migraciones, deploy, API pública, borrados o reorg | Spec + plan + reversión | Sí, antes de codificar |

Spec en `specs/NNN-slug.md`: objetivo, criterios verificables, fuera de alcance, tareas y
verificación. T2 añade plan, casos límite y reversión. La profundidad la decide el tamaño;
el permiso lo decide el riesgo.

DoD: resumen (3–5 líneas); criterios con evidencia; archivos tocados; comandos ejecutados y
resultado; `PROJECT.md`/`AGENTS_MEMORY.md` actualizados o «sin cambios durables»; propuesta
de commit.

## Reglas de este proyecto
- Comandos: <los verificados en `PROJECT.md`>
- Superficies de riesgo: <...>
- Convenciones: <...>
- Trampas conocidas: <...>

## Referencias
- `PROJECT.md` — stack, comandos, mapa y riesgos.
- `AGENTS_MEMORY.md` — decisiones y trampas aprendidas.
```

### 3.2 `PROJECT.md` (estado actual, mutable)

```markdown
# PROJECT.md — estado actual

> Describe el proyecto HOY. No es normativo: las reglas están en `AGENTS.md`.
> Si una ruta o un comando deja de ser cierto, corrígelo antes de seguir.

## Stack
- Lenguajes y versiones:
- Gestor / build:
- Runtime / deploy:

## Comandos verificados
| Acción | Comando | Verificado |
|---|---|---|
| test | | ? |
| lint | | ? |
| typecheck | | ? |
| build | | ? |

Solo comandos que existan de verdad. `?` = pendiente de confirmar.

## Riesgo
- Superficies críticas (auth, pagos, PII, migraciones...):
- Datos sensibles y dónde NO deben aparecer:
- Cómo se revierte un cambio:

## Mapa
- Entry points:
- Módulos principales:
- Flujo de datos:
- Trampas conocidas:

## Entornos
- Local:
- Staging:
- Producción:

## Supuestos pendientes
- ? ...
```

### 3.3 `AGENTS_MEMORY.md` (conocimiento durable)

```markdown
# AGENTS_MEMORY.md — conocimiento durable

> Solo lo que seguirá siendo cierto en 3 meses y no está en `PROJECT.md`.
> Formato: `YYYY-MM-DD — hecho (motivo). Verificación.`
> Máximo ~120 líneas. Poda lo obsoleto. Si contradice `AGENTS.md`, gana `AGENTS.md`.

## Decisiones
## Trampas y fallos conocidos
## Entorno y herramientas
```

No lo rellenes con el estado del proyecto (eso es `PROJECT.md`) ni con reglas (eso es
`AGENTS.md`). Si no hay nada durable todavía, déjalo con los encabezados.

### 3.4 `.opencode/opencode.jsonc` (opcional)

Créalo solo si hay MCP, permisos o configuración que valga la pena fijar. Si no, no lo crees.

```jsonc
{
  "$schema": "https://opencode.ai/config.json",

  // Red de seguridad: pedir por defecto, permitir lectura y git de consulta.
  "permissions": [
    { "action": "*", "resource": "*", "effect": "ask" },
    { "action": "read", "resource": "*", "effect": "allow" },
    { "action": "read", "resource": "*.env", "effect": "ask" },
    { "action": "shell", "resource": "git status *", "effect": "allow" },
    { "action": "shell", "resource": "git diff *", "effect": "allow" },
    { "action": "shell", "resource": "git push *", "effect": "deny" }
  ],

  "mcp": {
    "servers": {
      // Ejemplo: arranque lento por npx en frío o por automatizar un navegador.
      "browser": {
        "type": "local",
        "command": ["npx", "-y", "chrome-devtools-mcp@1.10.1", "--isolated"],
        "timeout": { "startup": 60000 }
      },
      // Ejemplo: lanzador local que lee credenciales en tiempo de ejecución.
      "database": {
        "type": "local",
        "command": ["node", ".opencode/mcp/database-mcp.mjs"],
        "timeout": { "startup": 120000 }
      }
    }
  }
}
```

Gana la última regla de permisos que coincide: las excepciones van después de la regla
amplia. `catalog` y `execution` casi nunca necesitan ajuste; `startup` sí.

---

## 4. MCP: configuración y lecciones

Aplica solo lo que el proyecto necesite. Cada servidor MCP consume contexto y tiempo de
arranque: no lo añadas «por si acaso».

### 4.1 Configuración

- En V2 los servidores van bajo `mcp.servers`, no directamente bajo `mcp`.
- `type: "local"` para procesos stdio; `type: "remote"` para HTTP.
- **Fija versiones** (`paquete@1.2.3`). `npx -y paquete` sin versión no es reproducible.
- Timeouts por servidor; no subas el global para tapar un caso concreto.
  - `startup`: 30 s por defecto. 60 s para navegadores; 120 s para `npx` en frío o
    servidores pesados.
  - `catalog`: 30 s por defecto.
  - `execution`: 12 h por defecto; rara vez hay que tocarlo.
- Secretos: variables de entorno (`{env:NAME}`) o un lanzador que las lea del proyecto.
  Nunca valores en `opencode.jsonc`, ni siquiera en un repo privado.
- `disabled: true` para conservar la configuración sin conectar el servidor.
- `codemode: false` solo si el servidor necesita exponer sus herramientas de forma nativa.

### 4.2 Seguridad

- Lectura por defecto. Escritura solo con permiso explícito para esa tarea.
- Nunca contra producción, ni con autorización previa de otra tarea.
- Un MCP de base de datos debe conectar de forma explícita y contra el entorno declarado.
- Deniega herramientas concretas con `{ "action": "<server>_<tool>", "resource": "*",
  "effect": "deny" }` en vez de desconectar el servidor entero.

### 4.3 Problemas conocidos y cómo diagnosticarlos

- **Arranque lento o «Request timed out»:** `npx` en frío puede tardar 70–100 s. Sube
  `timeout.startup` de ese servidor a 120000 y evita recrear la caché.
- **Caché parcial de `npx`:** si una instalación se cortó por timeout, el módulo queda
  incompleto (`Cannot find module ...`). Repara completando la instalación sin timeout
  corto y vuelve a conectar; no borres la caché a ciegas.
- **Servidor caído:** `opencode mcp list` muestra el estado. OpenCode no reintenta solo;
  reconecta en caliente con
  `opencode api post "/api/experimental/mcp/<server>/connect?location[directory]=<ruta>"`.
- **Artefactos de navegador:** algunos MCP escriben carpetas como `.playwright-mcp/`.
  Añádelas a `.gitignore`.
- **Certificados locales:** los perfiles aislados rechazan certificados autofirmados.
  Usa `--acceptInsecureCerts` solo contra localhost y solo en un servidor temporal.
- **Un navegador por motor:** no dupliques servidores si puedes reutilizar el mismo con
  otro `--executablePath`.

---

## 5. Criterios de aceptación del bootstrap

- [ ] `AGENTS.md` ≤80 líneas, sin reglas duplicadas y con reglas accionables.
- [ ] `PROJECT.md` con stack, comandos, riesgo, mapa y entornos.
- [ ] Todo comando registrado existe, o está marcado `?`.
- [ ] Toda ruta del mapa existe.
- [ ] `AGENTS_MEMORY.md` sin especulaciones; solo hechos durables.
- [ ] Ningún secreto, token, contraseña ni dato personal en los archivos.
- [ ] `.opencode/opencode.jsonc` es JSONC válido y solo contiene servidores necesarios.
- [ ] No se crearon carpetas vacías ni documentos preventivos.
- [ ] Los `?` están declarados en el handoff.
- [ ] Otro agente podría empezar mañana sin contexto adicional.

---

## 6. Handoff

```markdown
Bootstrap completado.

Archivos:
- AGENTS.md — reglas del proyecto
- PROJECT.md — stack, comandos y mapa
- AGENTS_MEMORY.md — conocimiento durable (inicial)
- .opencode/opencode.jsonc — <solo si aplica>

Stack: <...>
Comandos verificados: <...>
Riesgos: <...>
Supuestos abiertos: <...>
No creado: <... y por qué>

Siguiente paso: dime la primera tarea.
```

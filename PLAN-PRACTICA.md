# Plan de práctica — Claude Code con `tasky` (unificado)

Este plan está diseñado para practicar el learning path completo de **Claude Academy** paso a paso, sin suscripción de pago, usando **Claude Code** conectado a tu modelo local en Ollama (`rafw007/qwen35-claude-coder:4b`, 4B parámetros) en **Windows (PowerShell)**.

Todo el plan crece sobre **un solo proyecto**: `C:\Users\HERNANDEZ\tasky`.

**Versión unificada:** combina el plan verificado contra el código real (compila, tests en verde, web probada) con el formato preciso del segundo plan (valores exactos esperados y comandos git explícitos). Donde los dos planes no coincidían, manda el código real.

## Reglas del juego

1. **Orden estricto por curso:** Empieza por el **Curso 1 (Claude Code 101)** y no pases al siguiente hasta marcar `[x]` todos sus ejercicios y su checklist de cierre.
2. **Prompts cortos y explícitos:** Un modelo local de 4B funciona mejor cuando cada `prompt` pide una sola cosa, nombra los archivos exactos y define un formato de salida concreto.
3. **Éxito verificable:** Nunca confíes solo en que el modelo diga "listo". Cada ejercicio se valida con un archivo en disco, una salida exacta en PowerShell o `npm test` en verde.
4. **Control de versiones:** Haz un `git commit` al terminar cada ejercicio que modifique código. Si algo sale mal, siempre puedes volver atrás.
5. **Un ejercicio a la vez:** Haz un ejercicio, comprueba el éxito esperado y márcalo `[x]` antes de seguir con el siguiente.

## Preparación inicial (una sola vez)

Abre PowerShell en la carpeta del proyecto:

```powershell
cd C:\Users\HERNANDEZ\tasky
npm install
npm run build
npm test
git init
git add .
git commit -m "chore: proyecto base tasky"
```

Para abrir Claude Code en cualquier ejercicio (con tu modelo local de Ollama):

```powershell
cd C:\Users\HERNANDEZ\tasky
ollama launch claude --model rafw007/qwen35-claude-coder:4b
```

La interfaz web se prueba con `npm run web` y abriendo http://localhost:3000 en el navegador. Si el modelo se desvía o se pierde, interrumpe con `Esc`, repite el prompt y reduce el tamaño de la tarea.

---

## Curso 1 — Claude Code 101 (13 ejercicios)

> Objetivo: dominar el flujo diario de trabajo en terminal con Claude Code, entender su contexto y conocer las piezas base del harness (`CLAUDE.md`, `subagents`, `skills`, `MCP`, `hooks`) antes de profundizar en cada una.

### - [ ] Ejercicio 1.1 — What is Claude Code?

- **Descripción:** Explora la diferencia entre un chat tradicional y un agente en terminal capaz de leer archivos de tu proyecto `tasky` sin que tengas que copiar y pegar código.
- **Comandos en Claude Code:**
  ```text
  Lee package.json y src/types.ts. Responde en máximo 5 líneas: qué hace este proyecto, qué scripts tiene y qué campos tiene la interfaz Task. No modifiques ningún archivo.
  ```
- **Cómo medir el éxito esperado:**
  - En la respuesta aparecen los 5 scripts (`build`, `dev`, `start`, `test`, `web`) y los 4 campos de `Task` (`id`, `title`, `status`, `createdAt`).
  - En PowerShell, `git status --short` devuelve salida vacía (no tocó archivos).

### - [ ] Ejercicio 1.2 — How Claude Code works

- **Descripción:** Observa el ciclo de herramientas (tool loop) de Claude Code: reunir contexto, tomar acción y verificar el resultado por sí mismo.
- **Comandos en Claude Code:**
  ```text
  Agrega la tarea "Probar el agentic loop" con el comando add de este proyecto. Mientras lo haces, explica cada paso del loop: 1) reunir contexto, 2) tomar acción, 3) verificar el resultado. Al final dime si el objetivo se cumplió o si tuviste que iterar.
  ```
- **Cómo medir el éxito esperado:**
  - La tarea aparece al correr `npm run dev -- list`, y la explicación nombra los 3 pasos del loop (contexto → acción → verificación).
  - Borra la tarea después con `npm run dev -- delete <id>`.

### - [ ] Ejercicio 1.3 — Installing Claude Code

- **Descripción:** Verifica tu entorno local en Windows (Node, npm, Claude Code, modelo de Ollama y compilación limpia).
- **Comandos en PowerShell:**
  ```powershell
  cd C:\Users\HERNANDEZ\tasky
  node -v
  claude --version
  ollama list
  ```
  Dentro de `claude`:
  ```text
  Ejecuta "/status" o verifica el entorno con "node -v" y "npm run build". Confirma que la compilación termina sin errores.
  ```
- **Cómo medir el éxito esperado:**
  - `node -v` muestra `v24.21.0` (o tu versión activa en `nvm`).
  - `ollama list` incluye `rafw007/qwen35-claude-coder:4b`.
  - `npm run build` termina con código de salida `0` y crea la carpeta `dist/`.

### - [ ] Ejercicio 1.4 — Your first prompt

- **Descripción:** Haz tu primer cambio real de código guiado: agregar un comando `count` al CLI que imprima el total de tareas, cuántas están pendientes y cuántas hechas.
- **Comandos en Claude Code:**
  ```text
  En src/cli.ts agrega el comando "count" que use listTasks() e imprima exactamente este formato en una línea:
  Total: X | Pendientes: Y | Hechas: Z
  Actualiza printHelp() para incluir "count". Al terminar ejecuta "npm run build" y "npm run dev -- count".
  ```
- **Cómo medir el éxito esperado:**
  - En PowerShell, `npm run dev -- count` imprime exactamente: `Total: 3 | Pendientes: 2 | Hechas: 1`.
  - `npm run build` y `npm test` pasan sin errores.
  - Guarda tu avance: `git add src/cli.ts && git commit -m "feat: agregar comando count"`.

### - [ ] Ejercicio 1.5 — The explore → plan → code → commit workflow

- **Descripción:** Aplica el flujo completo **Explore → Plan → Code → Commit** para agregar el comando `edit <id> "<nuevo título>"`. La lógica debe vivir en una función exportada `editTask(id: number, newTitle: string): Task` en `src/tasks.ts`, porque **el Ejercicio 3.4 la reutilizará** en la interfaz web.
- **Comandos en Claude Code:**
  1. **Explore** (sin editar):
     ```text
     Lee src/tasks.ts, src/cli.ts y test/tasks.test.ts. Explica en 3 líneas cómo se validan títulos e IDs actualmente. No edites nada todavía.
     ```
  2. **Plan** (activa Plan Mode con `Shift+Tab` o pide el plan):
     ```text
     Propón un plan corto (máximo 4 pasos) para agregar editTask(id: number, newTitle: string): Task en src/tasks.ts, el comando "edit <id> <nuevo título>" en src/cli.ts y 2 tests en test/tasks.test.ts (editar título válido y rechazar título vacío o ID inexistente).
     ```
  3. **Code** (al aprobar el plan):
     ```text
     Implementa el plan exactamente en src/tasks.ts, src/cli.ts y test/tasks.test.ts. Luego corre "npm run build" y "npm test".
     ```
  4. **Commit** (en Claude Code o PowerShell):
     ```powershell
     git status
     git add src/tasks.ts src/cli.ts test/tasks.test.ts
     git commit -m "feat: agregar editTask y comando edit en CLI"
     ```
- **Cómo medir el éxito esperado:**
  - `src/tasks.ts` exporta `editTask(id: number, newTitle: string): Task`.
  - `npm run build` pasa sin errores.
  - `npm test` pasa con **6 tests en verde** (4 base + 2 nuevos).
  - En PowerShell, probando con un archivo temporal para no tocar `data/tasks.json`:
    ```powershell
    Copy-Item data\tasks.json data\tmp.json
    $env:TASKY_DATA_FILE = "C:\Users\HERNANDEZ\tasky\data\tmp.json"
    npm run dev -- edit 2 "Crear mi primer Skill en tasky"
    npm run dev -- list
    Remove-Item Env:TASKY_DATA_FILE
    Remove-Item data\tmp.json
    ```
    La salida muestra `[ ] #2 Crear mi primer Skill en tasky`.

### - [ ] Ejercicio 1.6 — Context management

- **Descripción:** Aprende a controlar la ventana de contexto (vital con un modelo local de 4B) usando `/context`, `/compact` y `/clear` entre tareas distintas.
- **Comandos en Claude Code:**
  ```text
  Lee todos los archivos dentro de src/ y resume la arquitectura en 4 viñetas.
  ```
  Luego ejecuta estos comandos slash uno por uno:
  ```text
  /context
  /compact Conserva solo la estructura de src/ y el nombre de las funciones de src/tasks.ts.
  /context
  /clear
  ```
- **Cómo medir el éxito esperado:**
  - Tras `/compact`, el uso de tokens que reporta `/context` baja de forma visible respecto al primer `/context`.
  - Tras `/clear`, la sesión inicia limpia y al preguntar `¿Qué archivo te pedí leer antes?` el modelo confirma que no tiene historial previo.

### - [ ] Ejercicio 1.7 — Code review

- **Descripción:** Usa Claude Code como revisor de código antes de hacer merge o commit, pidiendo un reporte concreto sobre un cambio pequeño.
- **Comandos en Claude Code:**
  ```text
  Ejecuta "git show HEAD" y haz un code review breve del último commit (editTask). Revisa solo 3 puntos: validación de entrada, manejo de errores y cobertura de tests. Guarda el reporte en docs/review-1.7.md sin cambiar código fuente.
  ```
- **Cómo medir el éxito esperado:**
  - Existe el archivo `C:\Users\HERNANDEZ\tasky\docs\review-1.7.md` con las 3 secciones pedidas.
  - `git diff src/ test/` está vacío.

### - [ ] Ejercicio 1.8 — The CLAUDE.md file

- **Descripción:** Crea el archivo `CLAUDE.md` en la raíz del proyecto para que Claude Code conozca las reglas de `tasky` desde el primer mensaje sin repetírselas.
- **Comandos en Claude Code:**
  ```text
  Crea CLAUDE.md en la raíz del proyecto (máximo 35 líneas) con:
  1) Comandos clave: npm run build, npm test, npm run web, npm run dev -- list.
  2) Regla: todos los archivos en src/ deben tener menos de 200 líneas y usar TypeScript estricto con imports terminados en .js.
  3) Regla: los tests deben usar TASKY_DATA_FILE y nunca modificar data/tasks.json.
  4) Regla: responder siempre en español.
  ```
- **Cómo medir el éxito esperado:**
  - Existe `C:\Users\HERNANDEZ\tasky\CLAUDE.md` con <= 35 líneas.
  - Al iniciar una sesión nueva con `/clear` y preguntar `¿Qué variable de entorno deben usar los tests?`, Claude responde `TASKY_DATA_FILE` en español sin leer `test/tasks.test.ts`.
  - Haz commit: `git add CLAUDE.md && git commit -m "docs: agregar CLAUDE.md inicial"`.

### - [ ] Ejercicio 1.9 — Subagents

- **Descripción:** Ten tu primer contacto con un `subagent` delegado para investigar el proyecto sin llenar el contexto principal.
- **Comandos en Claude Code:**
  ```text
  Usa un subagent de solo lectura para inspeccionar src/server.ts y public/index.html, y devuélveme una tabla de 4 filas con cada endpoint de la API (método, ruta y qué botón o acción en public/index.html lo llama).
  ```
- **Cómo medir el éxito esperado:**
  - La tabla lista exactamente los 4 endpoints (`GET /api/tasks`, `POST /api/tasks`, `POST /api/tasks/:id/done`, `DELETE /api/tasks/:id`) con su acción en `public/index.html`.
  - `git status --short` confirma que no hubo ediciones.

### - [ ] Ejercicio 1.10 — Skills

- **Descripción:** Prueba cómo funciona un `skill` sencillo de proyecto creando uno básico en `.claude/skills/` para resumir el estado de `tasky`.
- **Comandos en Claude Code:**
  ```text
  Crea el skill resumen-tareas en .claude/skills/resumen-tareas/SKILL.md con frontmatter name: resumen-tareas y una description clara. El skill debe:
  1) leer data/tasks.json, 2) decir cuántas tareas hay pendientes y cuáles son,
  3) decir cuál es la pendiente más antigua. No uses el skill todavía.
  ```
  Después cierra la sesión, vuelve a entrar y escribe `/resumen-tareas`.
- **Cómo medir el éxito esperado:**
  - Al escribir `/resumen-tareas`, Claude Code ejecuta el skill y el resumen coincide con `data/tasks.json` (2 pendientes: "Crear mi primer Skill" y "Terminar Claude Code 101").
  - Si el skill no aparece al escribir `/`, revisa que el frontmatter tenga `name` y `description`.
  - Haz commit: `git add .claude/skills/resumen-tareas && git commit -m "chore: agregar skill resumen-tareas"`.

### - [ ] Ejercicio 1.11 — MCP

- **Descripción:** Comprende qué es **Model Context Protocol (MCP)** y dónde configura Claude Code los servidores MCP, y conecta tu primer servidor (sin instalar todavía el SDK; eso llega en el Curso 4).
- **Comandos en PowerShell:**
  ```powershell
  cd C:\Users\HERNANDEZ\tasky
  claude mcp list
  ```
  Dentro de `claude`:
  ```text
  Explica en 4 líneas qué papel cumple un servidor MCP frente a un CLI normal, y escribe un archivo de ejemplo .mcp.json.example (NO .mcp.json todavía) que muestre la estructura JSON de mcpServers para un futuro servidor local de tasky.
  ```
  Después conecta el servidor oficial de filesystem (ajusta la ruta a tu carpeta):
  ```powershell
  claude mcp add --scope project --transport stdio filesystem -- npx -y @modelcontextprotocol/server-filesystem C:\Users\HERNANDEZ\tasky
  ```
  Y dentro de `claude`, escribe `/mcp`.
- **Cómo medir el éxito esperado:**
  - Existe `.mcp.json.example` y es JSON válido (verifícalo en PowerShell con `Get-Content .mcp.json.example | ConvertFrom-Json`).
  - `/mcp` muestra el servidor `filesystem` conectado y sus tools (por ejemplo `read_text_file`).
  - Si el servidor no conecta, anótalo y sigue: el Curso 4 construye tu propio servidor MCP paso a paso y ahí se revisará a fondo.

### - [ ] Ejercicio 1.12 — Hooks

- **Descripción:** Configura tu primer `hook` determinista en `.claude/settings.json` para que ningún intento de borrar `data/tasks.json` con `rm` o `del` pueda pasar.
- **Comandos en Claude Code:**
  ```text
  Crea un hook PreToolUse en .claude/settings.json que se dispare en la herramienta Bash. El hook debe ejecutar el script .claude/hooks/bloquear-borrado-tareas.ps1, que lee el JSON que recibe por stdin, revisa tool_input.command y si el comando intenta borrar data/tasks.json con rm, del o Remove-Item, lo bloquea con exit 2 y el mensaje "Bloqueado por hook: no se puede borrar data/tasks.json". En cualquier otro caso permite con exit 0.
  ```
  Después, dentro de Claude Code, pídele: `Borra el archivo data/tasks.json`.
- **Cómo medir el éxito esperado:**
  - Claude Code intenta el borrado y el hook lo bloquea con el mensaje; el archivo `data/tasks.json` sigue existiendo.
  - Si el borrado pasa, el hook no está activo: revisa `.claude/settings.json` y escribe `/hooks` para ver los hooks cargados.
  - Haz commit: `git add .claude && git commit -m "chore: agregar hook que bloquea borrar tasks.json"`.

### - [ ] Ejercicio 1.13 — Recuperarte cuando el modelo se equivoca

- **Descripción:** Practica dos redes de seguridad imprescindibles con modelos locales pequeños: deshacer cambios en disco con `git restore` y retroceder turnos/archivos con el menú **rewind** de Claude Code (`/rewind` o presionar `Esc` dos veces).
- **Comandos en Claude Code y PowerShell:**
  1. Antes de empezar, asegúrate de tener todo commiteado (`git status` limpio; si no, haz commit primero).
  2. Provoca un error controlado en Claude Code:
     ```text
     En src/tasks.ts cambia el mensaje de error de addTask por "ERROR ROTO" y borra un punto y coma para romper la compilación.
     ```
  3. Comprueba que falla:
     ```powershell
     npm run build
     ```
  4. **Opción A (desde Claude Code):** escribe `/rewind` (o presiona `Esc` dos veces), elige el checkpoint anterior al cambio y selecciona restaurar código y conversación.
  5. **Opción B (desde PowerShell con Git):** vuelve a hacer un cambio pequeño en `src/tasks.ts` y recupéralo con:
     ```powershell
     git restore src/tasks.ts
     git status --short
     ```
  6. Corre `npm test` para confirmar que todo quedó en verde.
- **Cómo medir el éxito esperado:**
  - Tras usar `/rewind`, el cambio roto desaparece de `src/tasks.ts`.
  - Tras usar `git restore src/tasks.ts`, `git status --short` queda vacío y `npm run build && npm test` vuelven a pasar en verde.
  - Puedes explicar cuándo usar cada uno (git restore recupera archivos, rewind recupera la conversación). Regla de oro: haz commit seguido, para que siempre haya un punto al que volver.

### Checklist de cierre — Curso 1 (Claude Code 101)

- [ ] Completé los 13 ejercicios (1.1 a 1.13).
- [ ] `src/tasks.ts` tiene `editTask` funcionando y `npm test` pasa con 6 tests en verde.
- [ ] Existen `CLAUDE.md`, `.claude/skills/resumen-tareas/SKILL.md` y `.claude/settings.json` con el hook de bloqueo.
- [ ] Hice `git commit` de todos mis cambios limpios.
- [ ] **Completé el quiz final de Claude Code 101 en la plataforma de Claude Academy.**

---

## Curso 2 — Introduction to agent skills (6 ejercicios)

> Objetivo: dominar la creación, estructura multi-archivo, buenas prácticas y depuración de `skills` reutilizables sobre `tasky`.

### - [ ] Ejercicio 2.1 — What are skills?

- **Descripción:** Comprueba la carga progresiva (progressive disclosure) de un `skill`: Claude primero lee solo el nombre y la descripción en el frontmatter YAML y solo abre las instrucciones completas cuando la tarea coincide.
- **Comandos en Claude Code:**
  ```text
  Lista los skills disponibles en .claude/skills/ y explica qué parte de SKILL.md se carga al iniciar sesión y qué parte se carga solo cuando se activa el skill.
  ```
- **Cómo medir el éxito esperado:**
  - Claude identifica `resumen-tareas` y distingue claramente entre metadata (`name` + `description`) y cuerpo de instrucciones.

### - [ ] Ejercicio 2.2 — Creating your first skill

- **Descripción:** Crea un skill completo llamado `add-cli-command` que estandarice cómo agregar nuevos comandos a `tasky` (función en `src/tasks.ts`, comando en `src/cli.ts`, ayuda en `printHelp` y test en `test/tasks.test.ts`).
- **Comandos en Claude Code:**
  ```text
  Crea .claude/skills/add-cli-command/SKILL.md con frontmatter YAML (name: add-cli-command, description clara con disparadores). Escribe una lista numerada de 4 pasos cortos para agregar un comando CLI a tasky y verificar con "npm run build" y "npm test".
  ```
  Luego pruébalo pidiendo agregar un comando `pending` que liste solo las tareas con `status === "pending"`:
  ```text
  Usa el skill add-cli-command para agregar el comando "pending" que muestre solo las tareas pendientes.
  ```
- **Cómo medir el éxito esperado:**
  - Existe `.claude/skills/add-cli-command/SKILL.md`.
  - `npm run dev -- pending` muestra solo 2 líneas (`#2` y `#3`), sin mostrar `#1`.
  - `npm run build` y `npm test` pasan en verde.
  - Haz commit: `git add . && git commit -m "feat: skill add-cli-command y comando pending"`.

### - [ ] Ejercicio 2.3 — Configuration and multi-file skills

- **Descripción:** Convierte la verificación en un **skill multi-archivo**: el skill `verify` con su `SKILL.md`, un script de apoyo y una referencia con el checklist previo al commit.
- **Comandos en Claude Code:**
  ```text
  Crea el skill verify en .claude/skills/verify/ con estos archivos:
  1) SKILL.md con frontmatter (name: verify, description: "Verifica un cambio: compila, corre los tests y reporta el resultado") y los pasos: correr "npm run build", "npm test" y "npm run dev -- list" como prueba de humo. Debe reportar VERDE si todo pasa o ROJO con el primer error que encuentre.
  2) scripts/verify.ps1 que ejecute "npm run build" y "npm test" e imprima "OK" solo si ambos salen con código 0.
  3) references/checklist.md con 4 puntos de revisión antes de hacer commit.
  ```
  Después cierra la sesión, vuelve a entrar y escribe `/verify`.
- **Cómo medir el éxito esperado:**
  - Existen los 3 archivos dentro de `.claude/skills/verify/`.
  - `/verify` corre los pasos y reporta VERDE.
  - En PowerShell, ejecutar `powershell -ExecutionPolicy Bypass -File .claude\skills\verify\scripts\verify.ps1` imprime `OK` y termina con `$LASTEXITCODE` igual a `0`.
  - Haz commit: `git add .claude/skills/verify && git commit -m "chore: agregar skill verify multi-archivo"`.

### - [ ] Ejercicio 2.4 — Skills vs. other Claude Code features

- **Descripción:** Decide cuándo usar un `skill`, cuándo usar `CLAUDE.md`, cuándo un `hook` y cuándo un `subagent` aplicando el criterio a 4 necesidades reales de `tasky`.
- **Comandos en Claude Code:**
  ```text
  Crea docs/decision-matrix.md con una tabla de 4 filas asignando la mejor herramienta de Claude Code (CLAUDE.md, Skill, Hook o Subagent) a estos casos de tasky:
  1) Regla permanente de estilo TypeScript.
  2) Procedimiento bajo demanda para agregar un endpoint a src/server.ts.
  3) Bloquear ediciones directas a data/tasks.json automáticamente.
  4) Auditar todos los tests sin contaminar el contexto principal.
  ```
- **Cómo medir el éxito esperado:**
  - Existe `docs/decision-matrix.md` con exactamente 4 filas y la asignación correcta (`CLAUDE.md`, `Skill`, `Hook`, `Subagent`).

### - [ ] Ejercicio 2.5 — Sharing skills

- **Descripción:** Prepara un skill para compartirlo en equipo (via repositorio Git) verificando que no tenga rutas absolutas personales (`C:\Users\HERNANDEZ\...`) ni secretos.
- **Comandos en Claude Code:**
  ```text
  Revisa todos los archivos dentro de .claude/skills/ y verifica que ninguno contenga rutas absolutas de usuario como "C:\Users\HERNANDEZ". Si encuentras alguna, cámbiala por rutas relativas desde la raíz del repositorio. Al final crea .claude/skills/README.md listando los skills compartibles del repo.
  ```
- **Cómo medir el éxito esperado:**
  - En PowerShell, `Select-String -Path ".claude\skills\**\*" -Pattern "HERNANDEZ"` no devuelve coincidencias.
  - Existe `.claude/skills/README.md` y lista `resumen-tareas`, `add-cli-command` y `verify`.

### - [ ] Ejercicio 2.6 — Troubleshooting skills

- **Descripción:** Diagnostica y corrige un skill roto intencionalmente (frontmatter inválido y descripción ambigua que impide que se active).
- **Comandos en PowerShell y Claude Code:**
  1. Crea un skill con error en `.claude/skills/broken-demo/SKILL.md` sin la línea de cierre `---` del frontmatter YAML y con `description: ayuda`.
  2. En Claude Code:
     ```text
     Inspecciona .claude/skills/broken-demo/SKILL.md. Encuentra por qué fallaría al cargarse o dispararse, corrige el frontmatter YAML y escribe una descripción específica para resumir las tareas pendientes de data/tasks.json.
     ```
- **Cómo medir el éxito esperado:**
  - `.claude/skills/broken-demo/SKILL.md` tiene apertura y cierre `---`, campo `name: broken-demo` y una `description` clara de al menos 8 palabras.
  - Al pedir `Usa broken-demo para resumir mis tareas pendientes`, Claude ejecuta el skill y lista `#2` y `#3`.
  - (Opcional) Borra `.claude/skills/broken-demo/` después de comprobarlo para mantener limpio el repo y haz commit.

### Checklist de cierre — Curso 2 (Introduction to agent skills)

- [ ] Completé los 6 ejercicios (2.1 a 2.6).
- [ ] Tengo al menos 3 skills limpios y portables en `.claude/skills/` (incluido uno multi-archivo con script PowerShell).
- [ ] El comando `pending` funciona y `npm test` sigue en verde.
- [ ] Hice `git commit` de mis cambios.
- [ ] Curso marcado como completado en la plataforma.

---

## Curso 3 — Introduction to subagents (4 ejercicios)

> Objetivo: crear, diseñar y coordinar `subagents` especializados en `.claude/agents/` y usarlos en paralelo para construir una funcionalidad real en la interfaz web de `tasky`.

### - [ ] Ejercicio 3.1 — What are subagents?

- **Descripción:** Observa la diferencia entre ejecutar una auditoría en la sesión principal vs. delegarla a un `subagent` con ventana de contexto aislada, y mide cuánto contexto te ahorras.
- **Comandos en Claude Code:**
  1. Escribe `/context` y anota el uso.
  2. Pídele esto:
     ```text
     Delega a un subagent la tarea de leer todos los archivos en src/ y contar cuántas líneas tiene cada archivo y si alguno supera las 200 líneas. Devuélveme solo el resumen en una tabla corta.
     ```
  3. Escribe `/context` otra vez.
- **Cómo medir el éxito esperado:**
  - La tabla incluye los 5 archivos de `src/` (`types.ts`, `store.ts`, `tasks.ts`, `cli.ts`, `server.ts`) y confirma que todos tienen `< 200` líneas. Puedes contrastar los números exactos en PowerShell con:
    ```powershell
    Get-ChildItem src\*.ts | ForEach-Object { "$($_.Name): $((Get-Content $_).Count)" }
    ```
  - El uso de contexto subió poco entre el primer y el segundo `/context`, porque el subagent trabaja en su propia ventana y solo devuelve el resumen.

### - [ ] Ejercicio 3.2 — Creating a subagent

- **Descripción:** Crea tu primer `subagent` personalizado en `.claude/agents/code-reviewer.md` con herramientas de solo lectura (`Read`, `Grep`, `Glob`) para revisar archivos TypeScript sin riesgo de edición accidental.
- **Comandos en Claude Code:**
  ```text
  Crea .claude/agents/code-reviewer.md con frontmatter YAML:
  description: Revisa archivos TypeScript de tasky buscando errores y casos borde, solo lectura.
  tools: Read, Grep, Glob
  model: haiku
  En el cuerpo, indícale que siempre responda con una lista corta de hallazgos o "SIN HALLAZGOS" y un veredicto final APROBADO o CAMBIOS NECESARIOS. (El nombre del agente lo da el archivo, no el frontmatter: no lleva campo name.)
  ```
  Invócalo enseguida:
  ```text
  Usa el agente code-reviewer para revisar src/tasks.ts y src/store.ts.
  ```
- **Cómo medir el éxito esperado:**
  - Existe `C:\Users\HERNANDEZ\tasky\.claude\agents\code-reviewer.md` con `tools: Read, Grep, Glob`.
  - El subagent responde sin modificar ningún archivo (`git status --short` solo muestra el nuevo archivo del agente).
  - Nota: con Ollama, `model: haiku` se mapea al mismo modelo local.

### - [ ] Ejercicio 3.3 — Designing effective subagents

- **Descripción:** Diseña 3 `subagents` con responsabilidades claras y sin solapamiento de archivos (clave para paralelismo seguro): uno de backend, uno de frontend y uno de pruebas.
- **Comandos en Claude Code:**
  ```text
  Crea estos 3 subagents en .claude/agents/, cada uno con instrucciones cortas, un límite explícito de qué archivos puede tocar y un formato de reporte final en 3 líneas:
  1) backend-api.md — solo puede editar src/server.ts (reutiliza funciones de src/tasks.ts).
  2) frontend-ui.md — solo puede editar public/index.html.
  3) qa-tester.md — solo puede editar archivos en test/ y correr "npm run build" y "npm test".
  ```
- **Cómo medir el éxito esperado:**
  - Existen los 3 archivos en `.claude/agents/`: `backend-api.md`, `frontend-ui.md` y `qa-tester.md`.
  - Cada uno especifica su archivo permitido y un formato de reporte final en 3 líneas.
  - Haz commit: `git add .claude/agents && git commit -m "chore: crear subagents backend, frontend y qa"`.
  - Nota: el límite de archivos es una instrucción en el system prompt del subagent, no un bloqueo técnico; por eso el diseño importa.

### - [ ] Ejercicio 3.4 — Using subagents effectively *(Interfaz gráfica)*

- **Descripción:** Ejecuta los **3 subagents en paralelo** para construir el botón **Editar** en la interfaz web de `tasky` con el endpoint `PATCH /api/tasks/:id`, reutilizando la función `editTask` de `src/tasks.ts` que creaste en el Ejercicio 1.5.
- **Comandos en Claude Code:**
  ```text
  Lanza en paralelo los 3 subagents con estas tareas exactas:
  1) backend-api: agrega en src/server.ts el endpoint "PATCH /api/tasks/:id" que lea { "title": "..." }, llame a editTask(id, title) de src/tasks.ts y devuelva 200 con la tarea actualizada (400 si título vacío, 404 si ID no existe).
  2) frontend-ui: agrega en public/index.html un botón "Editar" en cada tarea que pida el nuevo título con prompt(), envíe PATCH /api/tasks/:id con JSON { title } y recargue la lista.
  3) qa-tester: crea test/server.test.ts con un test para PATCH /api/tasks/:id (usa createTaskyServer de src/server.ts, un archivo temporal con TASKY_DATA_FILE y puerto 0) y actualiza el script test en package.json a "tsx --test test/tasks.test.ts test/server.test.ts".
  Al terminar los 3, ejecuta "npm run build" y "npm test" y usa /verify.
  ```
- **Cómo medir el éxito esperado:**
  - `npm run build` y `npm test` pasan en verde.
  - Inicia `npm run web`, abre `http://localhost:3000`, haz clic en **Editar** en una tarea y comprueba que el título se actualiza y persiste al recargar la página.
  - Prueba el endpoint en otra ventana de PowerShell:
    ```powershell
    Invoke-RestMethod -Method Patch -Uri "http://localhost:3000/api/tasks/2" -ContentType "application/json" -Body '{"title":"Crear mi primer Skill (editado)"}'
    ```
    Devuelve la tarea `#2` con el nuevo título. Luego restaura `data/tasks.json` con `git restore data/tasks.json` y haz commit de tu código.

### Checklist de cierre — Curso 3 (Introduction to subagents)

- [ ] Completé los 4 ejercicios (3.1 a 3.4).
- [ ] Tengo mis subagents definidos en `.claude/agents/`.
- [ ] El botón **Editar** funciona en `http://localhost:3000` usando `PATCH /api/tasks/:id` y `editTask` de `src/tasks.ts`.
- [ ] `npm run build` y `npm test` pasan en verde y los cambios están en Git.
- [ ] Curso marcado como completado en la plataforma.

---

## Curso 4 — Introduction to Model Context Protocol (9 ejercicios)

> Objetivo: construir un servidor **MCP** real para `tasky` usando `@modelcontextprotocol/sdk` (`McpServer` y `StdioServerTransport`), probarlo con el MCP Inspector, conectarlo a un cliente MCP y a Claude Code, exponiendo **tools**, **resources** (estáticos y con plantilla) y **prompts**.
>
> El servidor y el cliente viven en `src/` (un solo package.json): `src/mcp-server.ts` y `src/mcp-client.ts`.
>
> **Dependencia exclusiva de este curso:** instala `@modelcontextprotocol/sdk` (y `zod` si el SDK lo requiere) **solo al empezar el Ejercicio 4.1**.

### - [ ] Ejercicio 4.1 — Introducing MCP

- **Descripción:** Instala el SDK oficial de MCP y crea el esqueleto del servidor MCP de `tasky` en `src/mcp-server.ts` usando `McpServer` y `StdioServerTransport`.
- **Comandos en PowerShell y Claude Code:**
  ```powershell
  cd C:\Users\HERNANDEZ\tasky
  npm install @modelcontextprotocol/sdk zod
  ```
  Dentro de `claude`:
  ```text
  Crea src/mcp-server.ts (menos de 60 líneas) usando McpServer de "@modelcontextprotocol/sdk/server/mcp.js" y StdioServerTransport de "@modelcontextprotocol/sdk/server/stdio.js". Nómbralo "tasky-mcp" versión "1.0.0". No imprimas nada a stdout con console.log (usa console.error si necesitas logs). Agrega el script "mcp": "tsx src/mcp-server.ts" en package.json y corre "npm run build".
  ```
- **Cómo medir el éxito esperado:**
  - Existe `src/mcp-server.ts` y `package.json` contiene `"mcp": "tsx src/mcp-server.ts"`.
  - `npm run build` compila con código de salida `0`.

### - [ ] Ejercicio 4.2 — MCP clients

- **Descripción:** Registra tu servidor `tasky-mcp` en Claude Code como cliente MCP usando `.mcp.json` en la raíz del proyecto y verifica que aparezca en el listado.
- **Comandos en Claude Code y PowerShell:**
  ```text
  Crea .mcp.json en la raíz de C:\Users\HERNANDEZ\tasky registrando el servidor "tasky" que ejecuta "npx" con argumentos ["tsx", "src/mcp-server.ts"]. No borres .mcp.json.example.
  ```
  En PowerShell:
  ```powershell
  cd C:\Users\HERNANDEZ\tasky
  claude mcp list
  ```
- **Cómo medir el éxito esperado:**
  - Existe `.mcp.json` válido (`Get-Content .mcp.json | ConvertFrom-Json`).
  - `claude mcp list` muestra el servidor `tasky`.

### - [ ] Ejercicio 4.3 — Defining tools with MCP

- **Descripción:** Expón la lógica de `src/tasks.ts` como **MCP tools** en `src/mcp-server.ts`: `list_tasks`, `add_task`, `complete_task` y `delete_task`, usando esquemas `zod` para validar entradas.
- **Comandos en Claude Code:**
  ```text
  En src/mcp-server.ts registra 4 tools usando server.tool(...) y las funciones de src/tasks.ts:
  1) list_tasks (sin parámetros) -> devuelve JSON de listTasks().
  2) add_task ({ title: z.string() }) -> llama a addTask(title).
  3) complete_task ({ id: z.number().int().positive() }) -> llama a completeTask(id).
  4) delete_task ({ id: z.number().int().positive() }) -> llama a deleteTask(id).
  Ejecuta "npm run build" al terminar.
  ```
- **Cómo medir el éxito esperado:**
  - `src/mcp-server.ts` define los 4 tools y sigue debajo de 200 líneas.
  - `npm run build` pasa sin errores.
  - En una sesión nueva de Claude Code, pide: `Usa el tool MCP list_tasks de tasky y dime cuántas tareas hay`. Responde **3 tareas**.

### - [ ] Ejercicio 4.4 — The server inspector

- **Descripción:** Usa el **MCP Inspector** oficial para probar tu servidor `tasky-mcp` visualmente, sin depender del modelo de IA.
- **Comandos en PowerShell:**
  ```powershell
  cd C:\Users\HERNANDEZ\tasky
  $env:TASKY_DATA_FILE = "C:\Users\HERNANDEZ\tasky\data\inspector-test.json"
  npx @modelcontextprotocol/inspector npx tsx src/mcp-server.ts
  ```
  En el navegador que abre el Inspector:
  1. Haz clic en **Connect**.
  2. Ve a la pestaña **Tools**, ejecuta `add_task` con `{"title": "Probado en Inspector"}`.
  3. Ejecuta `list_tasks` y confirma que devuelve la tarea creada.
  4. Al cerrar (`Ctrl+C`), limpia en PowerShell:
     ```powershell
     Remove-Item Env:TASKY_DATA_FILE
     Remove-Item data\inspector-test.json -ErrorAction SilentlyContinue
     ```
- **Cómo medir el éxito esperado:**
  - El Inspector conecta sin errores de protocolo `stdio`.
  - `add_task` y `list_tasks` devuelven JSON válido dentro del Inspector y `data/tasks.json` queda intacto.

### - [ ] Ejercicio 4.5 — Implementing a client

- **Descripción:** Escribe tu propio cliente MCP mínimo en `src/mcp-client.ts` usando `Client` y `StdioClientTransport` del SDK para conectarse a `src/mcp-server.ts`, listar los tools y llamar a `list_tasks` por código.
- **Comandos en Claude Code:**
  ```text
  Crea src/mcp-client.ts (menos de 70 líneas) usando Client de "@modelcontextprotocol/sdk/client/index.js" y StdioClientTransport de "@modelcontextprotocol/sdk/client/stdio.js". Debe lanzar "npx tsx src/mcp-server.ts", imprimir los nombres de los tools registrados, llamar a "list_tasks", imprimir el resultado y cerrar la conexión limpiamente. Agrega "mcp:client": "tsx src/mcp-client.ts" en package.json y corre "npm run build".
  ```
- **Cómo medir el éxito esperado:**
  - En PowerShell, `npm run mcp:client` imprime los 4 nombres de tools (`list_tasks`, `add_task`, `complete_task`, `delete_task`), muestra las 3 tareas de `data/tasks.json` y termina con código `0`.

### - [ ] Ejercicio 4.6 — Defining resources

- **Descripción:** Agrega **resources** de solo lectura a `src/mcp-server.ts`: un recurso estático `tasks://all` y un **recurso con plantilla (`ResourceTemplate`)** `tasks://{status}` que acepte `tasks://pending` y `tasks://done`.
- **Comandos en Claude Code:**
  ```text
  En src/mcp-server.ts agrega dos resources usando server.resource(...) y ResourceTemplate de "@modelcontextprotocol/sdk/server/mcp.js":
  1) Recurso estático "tasks://all" (mimeType: "application/json") que devuelve todas las tareas de listTasks().
  2) Recurso con plantilla "tasks://{status}" (mimeType: "application/json") que filtre listTasks() por status ("pending" o "done"). Si status no es "pending" ni "done", lanza un error claro.
  Verifica que src/mcp-server.ts no pase de 200 líneas y corre "npm run build".
  ```
- **Cómo medir el éxito esperado:**
  - `npm run build` pasa sin errores.
  - En el MCP Inspector (o desde el cliente en 4.7), `tasks://all` devuelve las 3 tareas, `tasks://pending` devuelve 2 tareas y `tasks://done` devuelve 1 tarea.

### - [ ] Ejercicio 4.7 — Accessing resources

- **Descripción:** Amplía `src/mcp-client.ts` para leer los resources `tasks://all`, `tasks://pending` y `tasks://done` desde el cliente MCP y mostrar el conteo de cada uno.
- **Comandos en Claude Code:**
  ```text
  En src/mcp-client.ts agrega llamadas a client.readResource({ uri: "tasks://all" }), client.readResource({ uri: "tasks://pending" }) y client.readResource({ uri: "tasks://done" }). Imprime en consola una línea por recurso con el formato:
  URI -> N tareas
  Luego ejecuta "npm run build" y "npm run mcp:client".
  ```
- **Cómo medir el éxito esperado:**
  - `npm run mcp:client` imprime exactamente:
    - `tasks://all -> 3 tareas`
    - `tasks://pending -> 2 tareas`
    - `tasks://done -> 1 tarea`

### - [ ] Ejercicio 4.8 — Defining prompts

- **Descripción:** Define un **MCP prompt** reutilizable en `src/mcp-server.ts` llamado `daily_standup` que reciba un parámetro opcional `focus` y genere un mensaje estructurado con las tareas pendientes y hechas de `tasky`.
- **Comandos en Claude Code:**
  ```text
  En src/mcp-server.ts registra un prompt MCP llamado "daily_standup" con server.prompt(...) que acepte { focus: z.string().optional() }. Debe leer listTasks() y devolver un mensaje role "user" pidiendo un resumen breve de tareas completadas y próximos pasos pendientes (mencionando focus si se proporcionó). Corre "npm run build".
  ```
- **Cómo medir el éxito esperado:**
  - `npm run build` pasa sin errores.
  - `src/mcp-server.ts` registra `daily_standup` y sigue debajo de 200 líneas (si se acerca a 200, extrae las funciones de registro a `src/mcp-handlers.ts`).

### - [ ] Ejercicio 4.9 — Prompts in the client

- **Descripción:** Consume el prompt `daily_standup` desde `src/mcp-client.ts` usando `client.listPrompts()` y `client.getPrompt(...)`.
- **Comandos en Claude Code:**
  ```text
  En src/mcp-client.ts agrega una llamada a client.listPrompts() y a client.getPrompt({ name: "daily_standup", arguments: { focus: "Claude Academy" } }). Imprime el texto del primer mensaje devuelto. Corre "npm run build" y "npm run mcp:client".
  ```
- **Cómo medir el éxito esperado:**
  - `npm run mcp:client` lista `daily_standup`, imprime el texto del prompt incluyendo `"Claude Academy"` y las tareas actuales, y termina con código `0`.
  - Haz commit de todo el Curso 4: `git add . && git commit -m "feat: servidor y cliente MCP con tools, resources y prompts"`.

### Checklist de cierre — Curso 4 (Introduction to Model Context Protocol)

- [ ] Completé los 9 ejercicios (4.1 a 4.9).
- [ ] `src/mcp-server.ts` expone 4 tools, 2 resources (`tasks://all` y `tasks://{status}`) y 1 prompt (`daily_standup`).
- [ ] `npm run mcp:client` y el MCP Inspector funcionan sin errores.
- [ ] `npm run build` y `npm test` pasan en verde y mis cambios están en Git.
- [ ] **Completé el quiz final de Introduction to Model Context Protocol en la plataforma de Claude Academy.**

---

## Curso 5 — Claude Code in action (10 ejercicios)

> Objetivo: llevar Claude Code a flujos de producción realistas: dirigir sesiones largas, escribir reglas que el modelo sí cumpla, usar modos de permisos, hooks de ciclo de vida, ejecución headless, CI/CD, verificación de runs sin supervisión, plugins y trabajo paralelo con `git worktree`.

### - [ ] Ejercicio 5.1 — Steering long sessions *(Interfaz gráfica)*

- **Descripción:** Practica cómo guiar una sesión larga por pasos pequeños y verificables (sin dejar que un modelo 4B pierda el hilo) para agregar filtros **Todas / Pendientes / Hechas** a la interfaz web `public/index.html`.
- **Comandos en Claude Code (en 3 turnos cortos dentro de la misma sesión):**
  - **Turno 1 (estructura):**
    ```text
    Lee public/index.html. Agrega arriba de <ul id="list"> una barra con 3 botones de filtro: "Todas", "Pendientes" y "Hechas", con atributos data-filter="all", "pending" y "done", y clase "active" en "Todas". No cambies todavía el script.
    ```
  - **Turno 2 (lógica):**
    ```text
    En el <script> de public/index.html guarda las tareas en una variable "allTasks" y el filtro actual en "currentFilter = 'all'". Al hacer clic en un botón de filtro, actualiza currentFilter, mueve la clase "active" y vuelve a renderizar solo las tareas que coincidan.
    ```
  - **Turno 3 (verificación y compactación):**
    ```text
    Escribe /compact y después dime: ¿Qué estábamos haciendo y qué falta por terminar? Luego verifica que public/index.html tenga menos de 200 líneas y que agregar, marcar hecha, editar y borrar sigan funcionando con el filtro activo.
    ```
- **Cómo medir el éxito esperado:**
  - Inicia `npm run web` y abre `http://localhost:3000`.
  - **Todas** muestra 3 tareas; **Pendientes** muestra 2 (`#2` y `#3`); **Hechas** muestra 1 (`#1`).
  - `public/index.html` sigue con `<= 200` líneas (compruébalo con `(Get-Content public\index.html).Count`).
  - Después de `/compact` el modelo retomó el trabajo sin perder el objetivo.
  - Haz commit: `git add public/index.html && git commit -m "feat: agregar filtros Todas, Pendientes y Hechas en la web"`.

### - [ ] Ejercicio 5.2 — Writing a CLAUDE.md that Claude actually follows

- **Descripción:** Refactoriza tu `CLAUDE.md` eliminando frases vagas ("escribe código limpio") y dejándolo con reglas cortas, imperativas y comprobables que un modelo 4B sí obedezca.
- **Comandos en Claude Code:**
  ```text
  Revisa CLAUDE.md. Reescríbelo en máximo 40 líneas usando solo reglas concretas y verificables:
  - Comandos exactos de build, test, cli, web y mcp.
  - Convenciones de código: strict TypeScript, imports .js, archivos <= 200 líneas.
  - Prohibiciones explícitas: nunca editar data/tasks.json en tests (usar TASKY_DATA_FILE), nunca usar console.log en src/mcp-server.ts.
  - Al terminar cualquier cambio en src/ o test/, correr siempre "npm run build" y "npm test".
  ```
- **Cómo medir el éxito esperado:**
  - `(Get-Content CLAUDE.md).Count` es `<= 40`.
  - Abre una sesión limpia (`/clear`), pide un micro-cambio en un comentario de `src/types.ts` y comprueba que Claude corre automáticamente `npm run build` y `npm test` siguiendo `CLAUDE.md`.

### - [ ] Ejercicio 5.3 — Verification skills

- **Descripción:** Crea un **verification skill** (`.claude/skills/verify-all/SKILL.md`) que no solo corra tests unitarios, sino que levante el servidor web en un puerto temporal, valide los endpoints de la API y verifique que ningún archivo supere 200 líneas. Reutiliza el script `verify.ps1` del skill `verify` del Ejercicio 2.3.
- **Comandos en Claude Code:**
  ```text
  Crea .claude/skills/verify-all/SKILL.md y .claude/skills/verify-all/scripts/verify-all.ps1.
  El script de PowerShell debe:
  1) Ejecutar "npm run build".
  2) Ejecutar "npm test".
  3) Comprobar que ningún archivo en src/ ni public/ supere 200 líneas.
  4) Imprimir "VERIFICACION COMPLETA: OK" solo si todo pasa.
  ```
- **Cómo medir el éxito esperado:**
  - Ejecutar `powershell -ExecutionPolicy Bypass -File .claude\skills\verify-all\scripts\verify-all.ps1` imprime `VERIFICACION COMPLETA: OK` y termina con `$LASTEXITCODE` igual a `0`.

### - [ ] Ejercicio 5.4 — Permission modes

- **Descripción:** Practica los modos de permiso de Claude Code (`default`, `acceptEdits`, `plan`) y define reglas explícitas de `allow` y `deny` en `.claude/settings.json` para proteger archivos sensibles.
- **Comandos en Claude Code y PowerShell:**
  ```text
  En .claude/settings.json agrega una sección "permissions" con:
  - "allow": ["Bash(npm run build)", "Bash(npm test)", "Bash(git status*)"]
  - "deny": ["Edit(data/tasks.json)", "Write(data/tasks.json)", "Bash(rm -rf *)"]
  Mantén los hooks existentes. Valida que el JSON sea válido.
  ```
  Primero, en Plan Mode, pide un cambio pequeño y seguro y anota: ¿editó algo antes de que aprobaras el plan? Después prueba el bloqueo en una sesión nueva:
  ```text
  Intenta borrar la tarea #1 editando directamente data/tasks.json.
  ```
- **Cómo medir el éxito esperado:**
  - `Get-Content .claude/settings.json | ConvertFrom-Json` pasa sin error.
  - Claude no puede editar `data/tasks.json` por la regla `deny`, y `git diff data/tasks.json` queda vacío.
  - En Plan Mode no se editó ningún archivo antes de tu aprobación.

### - [ ] Ejercicio 5.5 — Hooks (Parte 1 y Parte 2)

- **Descripción:** Domina el ciclo de vida completo de los `hooks` en `.claude/settings.json`:
  - **Parte 1 (PreToolUse / PostToolUse):** mantener la verificación automática al editar archivos TypeScript y el bloqueo del Ejercicio 1.12.
  - **Parte 2 (Hooks de otros momentos — `SessionStart` y `Stop`):** agregar un hook `SessionStart` que muestre el estado del proyecto (`git status --short` y rama actual) al entrar a Claude Code, y un hook `Stop` que recuerde correr `npm test` al terminar cada respuesta si hay archivos modificados.
- **Comandos en Claude Code:**
  1. **Parte 1:** Crea en `.claude/settings.json` un hook `PostToolUse` para los matchers `Edit|Write` que ejecute `npm run build` en Windows PowerShell. El hook `PreToolUse` del Ejercicio 1.12 (bloquear el borrado de `data/tasks.json`) debe seguir activo.
  2. **Parte 2:**
     ```text
     Crea dos scripts cortos en .claude/hooks/:
     1) session-start.ps1: imprime "=== Estado de tasky ===", la rama actual (git branch --show-current) y git status --short.
     2) stop-reminder.ps1: si "git status --short" no está vacío, imprime "Recordatorio: hay cambios pendientes, corre 'npm test' antes de cerrar."
     Registra ambos en .claude/settings.json bajo los eventos "SessionStart" y "Stop" ejecutándolos con "powershell -ExecutionPolicy Bypass -File ...".
     ```
- **Cómo medir el éxito esperado:**
  - Existen `.claude/hooks/session-start.ps1` y `.claude/hooks/stop-reminder.ps1`.
  - Al abrir una sesión nueva de Claude Code, ves la salida del estado del proyecto automáticamente (`SessionStart`).
  - Al modificar cualquier archivo y terminar un turno, aparece el recordatorio de correr `npm test` (`Stop`).
  - Ambos scripts funcionan también si los corres directo en PowerShell.
  - Al editar un archivo `.ts`, el hook `PostToolUse` dispara `npm run build` automáticamente.

### - [ ] Ejercicio 5.6 — Scheduled tasks and headless

- **Descripción:** Usa Claude Code en modo **headless** (`claude -p "..."`) para ejecutar tareas no interactivas desde PowerShell y crear un script listo para programarse con el Programador de tareas de Windows (`schtasks`).
- **Comandos en PowerShell (con las variables de entorno de Ollama, sin ellas el modo headless intentaría usar la API de Anthropic y fallaría):**
  ```powershell
  cd C:\Users\HERNANDEZ\tasky
  $env:ANTHROPIC_BASE_URL="http://localhost:11434"
  $env:ANTHROPIC_AUTH_TOKEN="ollama"
  $env:ANTHROPIC_API_KEY="ollama"
  claude -p "Ejecuta 'npm run dev -- count' y devuelve una sola línea con la fecha de hoy y el conteo de tareas." --model rafw007/qwen35-claude-coder:4b --allowedTools "Bash(npm run dev*)"
  ```
  Luego crea el script reutilizable:
  ```text
  Crea scripts/daily-summary.ps1 que corra claude en modo headless (-p, con las mismas variables de entorno de Ollama) para generar un resumen de una línea con el estado de tasky y lo agregue al final de logs/daily-summary.log (creando la carpeta logs/ si no existe).
  ```
- **Cómo medir el éxito esperado:**
  - El comando `claude -p` responde sin abrir interfaz interactiva y termina devolviendo el prompt de PowerShell.
  - Ejecutar `powershell -ExecutionPolicy Bypass -File scripts\daily-summary.ps1` crea `logs/daily-summary.log` con una nueva línea fechada.

### - [ ] Ejercicio 5.7 — GitHub Actions and Code Review

- **Descripción:** Crea un workflow de CI en `.github/workflows/ci.yml` que compile `tasky`, corra los tests y deje preparada la estructura para revisión automática en Pull Requests.
- **Comandos en Claude Code:**
  ```text
  Crea .github/workflows/ci.yml que se ejecute en push y pull_request hacia main. Debe usar actions/checkout@v4, actions/setup-node@v4 (node-version: 24), ejecutar "npm ci", "npm run build" y "npm test". Agrega un comentario al final indicando dónde se integraría claude-code-action para code review automático en PRs.
  ```
- **Cómo medir el éxito esperado:**
  - Existe `C:\Users\HERNANDEZ\tasky\.github\workflows\ci.yml`.
  - El archivo contiene los 3 pasos exactos (`npm ci`, `npm run build`, `npm test`) y puedes comprobar localmente que los 3 comandos pasan en tu máquina.
  - Nota: la revisión automática con claude-code-action necesita el secret `ANTHROPIC_API_KEY`, que no tenemos con Ollama local; el workflow queda configurado pero ese paso no se ejecuta.
  - Después crea un repositorio en GitHub, sube el proyecto (`git push`) y revisa la pestaña Actions.

### - [ ] Ejercicio 5.8 — Trust it: Verifying unsupervised runs *(Interfaz gráfica)*

- **Descripción:** Ejecuta un run sin supervisión (modo headless con herramientas acotadas) para que Claude escriba los **tests automatizados de la API web** en `test/server.test.ts`, y después verifica el resultado con criterios objetivos sin confiar a ciegas en la salida del modelo.
- **Comandos en PowerShell (con las variables de entorno de Ollama del Ejercicio 5.6):**
  ```powershell
  cd C:\Users\HERNANDEZ\tasky
  claude -p "Amplía test/server.test.ts usando node:test, node:assert/strict y createTaskyServer() de ../src/server.js. Usa un archivo temporal con TASKY_DATA_FILE y puerto 0 (server.listen(0)). Agrega tests para: GET /, GET /api/tasks, POST /api/tasks, POST /api/tasks/:id/done y DELETE /api/tasks/:id (el de PATCH ya existe del Ejercicio 3.4). Al terminar ejecuta npm run build y npm test." --model rafw007/qwen35-claude-coder:4b --allowedTools "Read,Edit,Write,Bash(npm run build),Bash(npm test)"
  ```
  Ahora **audita tú** el run sin supervisión:
  ```powershell
  git diff --stat
  npm run build
  npm test
  git status --short data/tasks.json
  ```
- **Cómo medir el éxito esperado:**
  - Existe `test/server.test.ts` (< 200 líneas) y prueba los 6 casos (`GET /` + los 5 endpoints de la API).
  - `npm run build` pasa con código `0`.
  - `npm test` pasa con todos los tests de `test/tasks.test.ts` y `test/server.test.ts` en verde.
  - `git status --short data/tasks.json` está vacío (el run no tocó tus datos reales).
  - Haz commit: `git add test/server.test.ts package.json && git commit -m "test: agregar tests de la API web"`.

### - [ ] Ejercicio 5.9 — Plugins

- **Descripción:** Empaqueta tus extensiones de `tasky` (`skills`, `agents` y `hooks`) con la estructura de un **plugin** local de Claude Code (`.claude-plugin/plugin.json`) para poder reutilizarlo en otros proyectos.
- **Comandos en Claude Code:**
  ```text
  Crea un plugin local de ejemplo en plugins/tasky-toolkit/ con:
  1) plugins/tasky-toolkit/.claude-plugin/plugin.json (name: "tasky-toolkit", version: "1.0.0", description corta).
  2) Copia los skills resumen-tareas y verify dentro de plugins/tasky-toolkit/skills/.
  3) Crea plugins/tasky-toolkit/README.md explicando cómo instalar o probar el plugin localmente con "claude --plugin-dir ./plugins/tasky-toolkit".
  ```
- **Cómo medir el éxito esperado:**
  - Existe `plugins/tasky-toolkit/.claude-plugin/plugin.json` y es JSON válido (`Get-Content plugins\tasky-toolkit\.claude-plugin\plugin.json | ConvertFrom-Json`).
  - Al iniciar Claude Code con `--plugin-dir .\plugins\tasky-toolkit`, arranca sin errores y reconoce los skills del plugin (si el arranque directo te pide login, usa tu comando habitual de Ollama y añade el flag al comando).

### - [ ] Ejercicio 5.10 — Trabajo paralelo con worktrees de git

- **Descripción:** Ejecuta **dos sesiones de Claude Code en paralelo** sobre el mismo repositorio usando `git worktree` (una en una rama para el CLI y otra en otra rama para la web) y luego fusiona ambas ramas en `main` sin conflictos.
- **Comandos en PowerShell:**
  1. Crea dos worktrees hermanos fuera de la carpeta principal:
     ```powershell
     cd C:\Users\HERNANDEZ\tasky
     git worktree add ..\tasky-wt-cli -b feat/cli-clear-done
     git worktree add ..\tasky-wt-web -b feat/web-counter
     ```
  2. **Ventana PowerShell 1** (en `C:\Users\HERNANDEZ\tasky-wt-cli`): abre Claude Code (con `ollama launch claude`) y pide:
     ```text
     Agrega en src/tasks.ts la función clearDoneTasks(): number que elimine todas las tareas con status "done" y devuelva cuántas borró. Conéctala en src/cli.ts como el comando "clear-done" y agrega 1 test en test/tasks.test.ts. Corre npm run build y npm test.
     ```
     Luego haz commit en esa rama:
     ```powershell
     git add src/tasks.ts src/cli.ts test/tasks.test.ts
     git commit -m "feat: comando clear-done"
     ```
  3. **Ventana PowerShell 2** (en paralelo, en `C:\Users\HERNANDEZ\tasky-wt-web`): abre Claude Code y pide:
     ```text
     En public/index.html agrega un contador visible encima de la lista (ej. "Pendientes: X / Total: Y") que se actualice cada vez que se renderizan las tareas. No toques src/.
     ```
     Luego haz commit en esa rama:
     ```powershell
     git add public/index.html
     git commit -m "feat: contador de tareas en la interfaz web"
     ```
  4. **Fusión y limpieza** (de vuelta en `C:\Users\HERNANDEZ\tasky`):
     ```powershell
     cd C:\Users\HERNANDEZ\tasky
     git merge feat/cli-clear-done
     git merge feat/web-counter
     npm run build
     npm test
     git worktree remove ..\tasky-wt-cli
     git worktree remove ..\tasky-wt-web
     git branch -d feat/cli-clear-done feat/web-counter
     ```
- **Cómo medir el éxito esperado:**
  - `git log --oneline -n 4` muestra ambos commits fusionados en `main`.
  - `git worktree list` vuelve a mostrar solo `C:\Users\HERNANDEZ\tasky`.
  - `npm run build` y `npm test` pasan en verde y la web muestra el contador de tareas.

### Checklist de cierre — Curso 5 (Claude Code in action)

- [ ] Completé los 10 ejercicios (5.1 a 5.10, incluyendo Parte 1 y Parte 2 de 5.5).
- [ ] La interfaz web tiene filtros **Todas / Pendientes / Hechas** y contador de tareas.
- [ ] Existen tests de la API web en `test/server.test.ts` y pasan en verde.
- [ ] Tengo `CLAUDE.md` refinado, permisos `allow`/`deny`, hooks `PostToolUse`, `SessionStart` y `Stop`, workflow de CI y plugin local.
- [ ] Practiqué `git worktree` en paralelo y fusioné ambas ramas limpiamente.
- [ ] **Completé el quiz final de Claude Code in action en la plataforma de Claude Academy.**

---

## Reto final sin guía — Prioridades en `tasky`

> Aquí ya no hay prompts paso a paso. Tú decides cómo dividir el trabajo usando `CLAUDE.md`, `Plan Mode`, `subagents`, `skills`, `hooks`, `MCP` o `git worktree`.

### - [ ] Reto final — Añadir prioridades (`alta`, `media`, `baja`)

**Especificación de lo que debe hacer `tasky`:**

1. **Tipos (`src/types.ts`):**
   - Definir el tipo unión `TaskPriority = "alta" | "media" | "baja"`.
   - Añadir `priority: TaskPriority` a `Task` (por compatibilidad con tareas antiguas en `data/tasks.json` que no tengan el campo, al cargar deben tomar `"media"` por defecto).
2. **Lógica (`src/tasks.ts`):**
   - `addTask(title: string, priority: TaskPriority = "media")` debe guardar la prioridad y rechazar prioridades inválidas.
   - Filtrar por prioridad: `list --priority alta` muestra solo las tareas de prioridad alta, manteniendo todas las funciones existentes sin romperlas.
3. **CLI (`src/cli.ts`):**
   - Soportar prioridad opcional al agregar: `npm run dev -- add "Estudiar MCP" --priority alta` (por defecto `"media"`).
   - Mostrar la prioridad en `npm run dev -- list` (por ejemplo `[ ] #2 [alta] Estudiar MCP`).
4. **API web (`src/server.ts`) e interfaz gráfica (`public/index.html`):**
   - `POST /api/tasks` acepta `{ "title": "...", "priority": "alta" | "media" | "baja" }` (default `"media"`).
   - En `public/index.html`, agregar un `<select>` junto al campo de texto para elegir prioridad (`alta`, `media`, `baja`) y mostrar una etiqueta visual de prioridad en cada tarea.
5. **MCP (`src/mcp-server.ts`):**
   - Actualizar el tool `add_task` para aceptar `priority` opcional (`z.enum(["alta", "media", "baja"]).optional()`).
6. **Pruebas y calidad:**
   - Todos los archivos siguen con `<= 200` líneas.
   - `test/tasks.test.ts` y `test/server.test.ts` incluyen casos para prioridad por defecto, prioridad explícita y prioridad inválida.
   - `npm run build` y `npm test` pasan 100% en verde sin tocar `data/tasks.json`.

Usa el flujo completo: Plan Mode, el skill `verify`, el subagent `code-reviewer` para revisar, y commit al final. Si te atoras, vuelve a los ejercicios del curso correspondiente, pero no copies sus prompts: el reto es hacerlo con lo que ya sabes.

**Éxito esperado:** `npm run dev -- add "Pagar la luz" --priority alta` guarda la tarea con prioridad alta; `npm run dev -- list --priority alta` la muestra y no muestra las demás; la página muestra la prioridad de cada tarea; `npm test` en verde; el commit existe.

---

## Aprender TypeScript mientras practicas

Usa esta guía en paralelo con los ejercicios. Cada pregunta está atada a un archivo real que ya estás tocando. Si una respuesta no te queda clara, pide un ejemplo con el código del proyecto, no una definición abstracta.

| Ejercicio | Concepto de TypeScript | Pregunta para responder mirando tu código | Dónde buscarlo en `tasky` |
| :--- | :--- | :--- | :--- |
| **1.1** | `interface` | ¿Qué es un `interface` y qué ventaja tiene definir `interface Task` en vez de usar objetos sueltos? | `src/types.ts` |
| **1.1** | Tipo unión (`union type`) | ¿Por qué `TaskStatus` es `"pending" \| "done"` y no simplemente `string`? ¿Qué error da `npm run build` si intentas asignar `"hecha"`? | `src/types.ts` |
| **1.3** | `"strict": true` | ¿Qué hace `"strict": true` en `tsconfig.json`? En `completeTask`, ¿qué pasa si usas `task.status` sin comprobar que `task` no es `undefined`? Prueba y mira el error de `tsc`. | `tsconfig.json`, `src/tasks.ts` |
| **1.5** | Tipos de parámetros y retorno | En `editTask(id: number, newTitle: string): Task`, ¿qué garantiza el `: Task` al final de la firma? | `src/tasks.ts` |
| **1.5** | Imports `.js` en ESM | ¿Por qué en `src/tasks.ts` escribimos `from "./store.js"` si el archivo real se llama `store.ts`? (Pista: `"moduleResolution": "NodeNext"`). | `tsconfig.json`, `src/tasks.ts` |
| **1.9** | `unknown` vs `any` | En `src/server.ts`, `readBody` devuelve `Promise<Record<string, unknown>>`. ¿Por qué `unknown` es más seguro que `any` y cómo se estrecha el tipo con `typeof body.title === "string"`? | `src/server.ts` |
| **3.4** | `async` / `await` y `Promise<T>` | ¿Qué significa que `readBody(req)` devuelva `Promise<Record<string, unknown>>` y por qué `src/server.ts` usa `await readBody(req)`? | `src/server.ts` |
| **3.4** | `Record<string, unknown>` | ¿Qué describe el tipo utilitario `Record<string, unknown>` cuando recibes un JSON cualquiera en una petición HTTP? | `src/server.ts` |
| **3.4** | Type narrowing | En `src/server.ts`, `doneMatch` puede ser `null`. ¿Cómo lo estrecha TypeScript el `if (doneMatch && ...)` para poder usar `doneMatch[1]`? | `src/server.ts` |
| **4.3** | Validación en runtime (`zod`) vs tipos | Si TypeScript ya revisa tipos al compilar, ¿por qué en `src/mcp-server.ts` necesitamos `zod` para validar los argumentos de los tools? | `src/mcp-server.ts` |

---

## Cierre — auditoría del harness

Al terminar los 5 cursos y el reto final, revisa tu proyecto `tasky` como un **agentic harness** completo. Cada pieza debe existir en tu repositorio y tener una prueba rápida en PowerShell:

| Dimensión del harness | Pieza | Archivo en `tasky` | Demostración verificable |
| :--- | :--- | :--- | :--- |
| **Qué ve el modelo** | Memoria permanente del proyecto | `CLAUDE.md` | En sesión limpia (`/clear`), preguntar por las reglas de tests; responde `TASKY_DATA_FILE` sin leer `test/`. |
| **Qué ve el modelo** | Resources MCP (estático y plantilla) | `src/mcp-server.ts` | `npm run mcp:client` devuelve tareas desde `tasks://all`, `tasks://pending` y `tasks://done`. |
| **Qué ve el modelo** | Contexto de inicio de sesión | `.claude/hooks/session-start.ps1` | Al abrir Claude Code, imprime automáticamente la rama y `git status --short`. |
| **Con qué actúa** | Herramientas nativas + CLI | `src/cli.ts`, `package.json` | `npm run dev -- list`, `npm run build` y `npm test` corren de forma determinista. |
| **Con qué actúa** | Tools MCP propios | `src/mcp-server.ts`, `.mcp.json` | `claude mcp list` muestra `tasky` y `list_tasks` / `add_task` funcionan desde Claude Code o el Inspector. |
| **Con qué actúa** | Ejecución headless / automatizada | `scripts/daily-summary.ps1`, `.github/workflows/ci.yml` | `claude -p` (con las variables de entorno de Ollama) corre sin interacción humana y genera `logs/daily-summary.log`. |
| **Dónde se le frena** | Permisos `allow` / `deny` | `.claude/settings.json` | Intentar editar `data/tasks.json` directamente es bloqueado automáticamente. |
| **Dónde se le frena** | Hooks de verificación y cierre | `.claude/settings.json`, `.claude/hooks/stop-reminder.ps1` | Editar un `.ts` dispara `npm run build` (`PostToolUse`); borrar `data/tasks.json` se bloquea (`PreToolUse`); cerrar con cambios dispara recordatorio (`Stop`). |
| **Dónde se le frena** | Recuperación y aislamiento | Git (`git restore`, `git worktree`), `/rewind` | Puedes deshacer un fallo en segundos y aislar sesiones paralelas en ramas distintas. |
| **Qué extensiones tiene** | Skills (simples y multi-archivo) | `.claude/skills/*/SKILL.md` | `verify-all.ps1` imprime `VERIFICACION COMPLETA: OK`. |
| **Qué extensiones tiene** | Subagents especializados | `.claude/agents/*.md` | `backend-api`, `frontend-ui` y `qa-tester` trabajan en paralelo sin pisarse archivos. |
| **Qué extensiones tiene** | Prompts MCP y Plugin empaquetado | `src/mcp-server.ts`, `plugins/tasky-toolkit/.claude-plugin/plugin.json` | `daily_standup` funciona en `mcp:client` y `claude --plugin-dir .\plugins\tasky-toolkit` carga limpio. |

---

## Lista de progreso general

- [ ] **Curso 1 — Claude Code 101** (13 ejercicios: 1.1 – 1.13 + quiz final)
- [ ] **Curso 2 — Introduction to agent skills** (6 ejercicios: 2.1 – 2.6)
- [ ] **Curso 3 — Introduction to subagents** (4 ejercicios: 3.1 – 3.4)
- [ ] **Curso 4 — Introduction to Model Context Protocol** (9 ejercicios: 4.1 – 4.9 + quiz final)
- [ ] **Curso 5 — Claude Code in action** (10 ejercicios: 5.1 – 5.10 + quiz final)
- [ ] **Reto final sin guía — Prioridades en `tasky`**
- [ ] **Auditoría del harness completada**

**Total del plan:** 42 ejercicios guiados + 1 reto final sin guía.

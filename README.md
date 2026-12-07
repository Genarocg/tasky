# tasky — gestor de tareas en TypeScript

Proyecto de práctica para aprender Claude Code siguiendo el learning path de
Claude Academy: Claude Code 101, Introduction to agent skills, Introduction
to subagents, Introduction to Model Context Protocol y Claude Code in action.

Un solo proyecto que va creciendo con cada curso. Todo el "harness" de
Claude Code vive en este repo: `CLAUDE.md`, `.claude/skills/`,
`.claude/agents/`, `.claude/settings.json` (hooks), `.mcp.json` y los
workflows de GitHub Actions se crean ejercicio a ejercicio.

## Requisitos

- Node.js 18 o superior (Genaro usa Node v24.21.0 con nvm)
- npm

## Instalación

```powershell
npm install
```

## Uso en terminal

```powershell
npm run dev -- list
npm run dev -- add "Estudiar MCP"
npm run dev -- done 2
npm run dev -- delete 1
npm run dev -- help
```

Otros comandos:

```powershell
npm run build   # compila TypeScript a dist/
npm start       # corre la versión compilada
npm test        # corre los tests (node:test + tsx)
```

Las tareas se guardan en `data/tasks.json`.

## Interfaz web

```powershell
npm run web
```

Abre http://localhost:3000 en el navegador: verás la lista de tareas, con
botones para marcarlas como hechas y borrarlas, y un campo para agregar
nuevas. La página usa la misma lógica que la terminal (los mismos datos de
`data/tasks.json`) a través de una pequeña API:

- `GET /api/tasks` — lista las tareas
- `POST /api/tasks` — agrega una tarea (`{ "title": "..." }`)
- `POST /api/tasks/:id/done` — marca una tarea como hecha
- `DELETE /api/tasks/:id` — elimina una tarea

## Estructura

```
tasky/
  src/
    cli.ts      # punto de entrada: lee los argumentos y despacha comandos
    tasks.ts    # lógica de negocio: add, list, done, delete
    store.ts    # lee y escribe data/tasks.json
    types.ts    # tipos Task y TaskStatus
    server.ts   # servidor web + API (para la interfaz gráfica)
  public/
    index.html  # la página web
  test/
    tasks.test.ts
  data/
    tasks.json  # almacén de tareas (se crea con 3 tareas de ejemplo)
```

## Practicar con Claude Code (Ollama local)

Desde la carpeta del proyecto:

```powershell
ollama launch claude --model rafw007/qwen35-claude-coder:4b
```

El plan completo de práctica está en **`PLAN-PRACTICA.md`**: un ejercicio por
cada lección de cada curso, en orden, empezando por Claude Code 101. No se
avanza al siguiente curso hasta terminar el actual. Tres ejercicios son
sobre la interfaz web: el 3.4 (botón Editar), el 5.1 (filtros) y el 5.8
(tests de la API).

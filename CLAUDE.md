# CLAUDE.md

## Comandos clave
- `npm run build` — Compila el proyecto TypeScript.
- `npm test` — Ejecuta el suite de tests.
- `npm run web` — Inicia la interfaz web.
- `npm run dev -- list` — Lista las tareas desde la CLI en modo desarrollo.

## Reglas del proyecto

1. **Línea de código en `src/`**: Cada archivo debe tener ≤ 200 líneas y usar TypeScript estricto. Todos los imports deben terminar en `.js` (ej. `import { foo } from "./tasks.js"`).

2. **Tests seguros**: Los tests deben utilizar la variable de entorno `TASKY_DATA_FILE` y nunca modificar directamente `data/tasks.json`.

3. **Idioma**: Siempre responder en español.

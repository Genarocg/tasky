import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Task } from "./types.js";

// El archivo de datos se puede cambiar con la variable de entorno
// TASKY_DATA_FILE (los tests la usan para no tocar tus tareas reales).
function resolveDataFile(): string {
  if (process.env.TASKY_DATA_FILE) {
    return process.env.TASKY_DATA_FILE;
  }
  return join(process.cwd(), "data", "tasks.json");
}

export function loadTasks(): Task[] {
  const file = resolveDataFile();
  if (!existsSync(file)) {
    return [];
  }
  const raw = readFileSync(file, "utf-8");
  return JSON.parse(raw) as Task[];
}

export function saveTasks(tasks: Task[]): void {
  const file = resolveDataFile();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(tasks, null, 2) + "\n", "utf-8");
}

export function nextId(tasks: Task[]): number {
  return tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
}

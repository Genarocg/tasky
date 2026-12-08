#!/usr/bin/env node
import { addTask, completeTask, deleteTask, editTask, listTasks } from "./tasks.js";

function countTasks(): { total: number; pending: number; done: number } {
  const tasks = listTasks();
  let pending = 0;
  let done = 0;
  for (const task of tasks) {
    if (task.status === "pending") pending++;
    else done++;
  }
  return { total: tasks.length, pending, done };
}

function printHelp(): void {
  console.log(`tasky - gestor de tareas en TypeScript
Uso:
  tasky add "titulo"    Agrega una tarea
  tasky list            Lista todas las tareas
  tasky done <id>       Marca una tarea como hecha
  tasky delete <id>     Elimina una tarea
  tasky edit <id> "nuevo título"  Edita el titulo de una tarea
  tasky count            Cuenta las tareas por estado
  tasky help            Muestra esta ayuda`);
}

function main(): void {
  const [command, ...args] = process.argv.slice(2);

  switch (command) {
    case "add": {
      const title = args.join(" ").trim();
      if (!title) {
        console.error('Falta el titulo. Uso: tasky add "titulo"');
        process.exit(1);
      }
      const task = addTask(title);
      console.log(`Tarea #${task.id} agregada: ${task.title}`);
      break;
    }

    case "list": {
      const tasks = listTasks();
      if (tasks.length === 0) {
        console.log('No hay tareas. Agrega una con: tasky add "titulo"');
        break;
      }
      for (const task of tasks) {
        const mark = task.status === "done" ? "[x]" : "[ ]";
        console.log(`${mark} #${task.id} ${task.title}`);
      }
      break;
    }

    case "done": {
      const id = Number(args[0]);
      if (!Number.isInteger(id)) {
        console.error("Falta un id valido. Uso: tasky done <id>");
        process.exit(1);
      }
      const task = completeTask(id);
      if (!task) {
        console.error(`No existe la tarea #${id}`);
        process.exit(1);
      }
      console.log(`Tarea #${task.id} completada: ${task.title}`);
      break;
    }

    case "delete": {
      const id = Number(args[0]);
      if (!Number.isInteger(id)) {
        console.error("Falta un id valido. Uso: tasky delete <id>");
        process.exit(1);
      }
      const ok = deleteTask(id);
      if (!ok) {
        console.error(`No existe la tarea #${id}`);
        process.exit(1);
      }
      console.log(`Tarea #${id} eliminada`);
      break;
    }

    case "edit": {
      const id = Number(args[0]);
      if (!Number.isInteger(id)) {
        console.error("Falta un id valido. Uso: tasky edit <id> \"nuevo título\"");
        process.exit(1);
      }
      const newTitle = args.slice(1).join(" ").trim();
      if (!newTitle) {
        console.error('Falta el titulo. Uso: tasky edit <id> "nuevo título"');
        process.exit(1);
      }
      const task = editTask(id, newTitle);
      if (!task) {
        console.error(`No existe la tarea #${id}`);
        process.exit(1);
      }
      console.log(`Tarea #${task.id} editada: ${task.title}`);
      break;
    }

    case "count": {
      const counts = countTasks();
      console.log(`Total: ${counts.total} | Pendientes: ${counts.pending} | Hechas: ${counts.done}`);
      break;
    }

    case "help":
    case undefined:
      printHelp();
      break;

    default:
      console.error(`Comando desconocido: ${command}`);
      printHelp();
      process.exit(1);
  }
}

main();

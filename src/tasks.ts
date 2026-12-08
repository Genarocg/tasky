import type { Task } from "./types.js";
import { loadTasks, nextId, saveTasks } from "./store.js";

export function addTask(title: string): Task {
  const tasks = loadTasks();
  const task: Task = {
    id: nextId(tasks),
    title: title.trim(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  saveTasks(tasks);
  return task;
}

export function listTasks(
  filter: "all" | "pending" | "done" = "all",
): Task[] {
  const tasks = loadTasks();
  if (filter === "all") {
    return tasks;
  }
  return tasks.filter((task) => task.status === filter);
}

export function completeTask(id: number): Task | undefined {
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return undefined;
  }
  task.status = "done";
  saveTasks(tasks);
  return task;
}

export function deleteTask(id: number): boolean {
  const tasks = loadTasks();
  const kept = tasks.filter((t) => t.id !== id);
  if (kept.length === tasks.length) {
    return false;
  }
  saveTasks(kept);
  return true;
}

export function editTask(id: number, newTitle: string): Task | undefined {
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return undefined;
  }
  task.title = newTitle.trim();
  saveTasks(tasks);
  return task;
}

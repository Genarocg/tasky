import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { addTask, completeTask, deleteTask, editTask, listTasks } from "../src/tasks.js";

describe("tasks", () => {
  beforeEach(() => {
    // Cada test usa su propio archivo temporal, no toca data/tasks.json
    const dir = mkdtempSync(join(tmpdir(), "tasky-test-"));
    process.env.TASKY_DATA_FILE = join(dir, "tasks.json");
  });

  it("agrega una tarea pendiente", () => {
    const task = addTask("Aprender TypeScript");
    assert.equal(task.id, 1);
    assert.equal(task.title, "Aprender TypeScript");
    assert.equal(task.status, "pending");
    assert.equal(listTasks().length, 1);
  });

  it("marca una tarea como hecha", () => {
    const task = addTask("Estudiar MCP");
    const done = completeTask(task.id);
    assert.equal(done?.status, "done");
    assert.equal(listTasks("done").length, 1);
    assert.equal(listTasks("pending").length, 0);
  });

  it("elimina una tarea", () => {
    const task = addTask("Tarea temporal");
    assert.equal(deleteTask(task.id), true);
    assert.equal(listTasks().length, 0);
    assert.equal(deleteTask(999), false);
  });

  it("devuelve undefined al completar una tarea inexistente", () => {
    assert.equal(completeTask(999), undefined);
  });

  it("edita el titulo de una tarea existente", () => {
    const task = addTask("Tarea original");
    const edited = editTask(task.id, "Nuevo título actualizado");
    assert.ok(edited);
    assert.equal(edited.id, task.id);
    assert.equal(edited.title, "Nuevo título actualizado");
  });

  it("devuelve undefined al editar una tarea inexistente", () => {
    const result = editTask(999, "nuevo titulo");
    assert.equal(result, undefined);
  });
});

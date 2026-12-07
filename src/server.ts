import {
  createServer,
  type IncomingMessage,
  type Server,
  type ServerResponse,
} from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { addTask, completeTask, deleteTask, listTasks } from "./tasks.js";

const PORT = Number(process.env.TASKY_PORT ?? 3000);
const publicDir = join(process.cwd(), "public");

function sendJson(res: ServerResponse, status: number, data: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

async function readBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(chunk as Buffer);
  }
  if (chunks.length === 0) {
    return {};
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf-8")) as Record<
    string,
    unknown
  >;
}

export async function requestHandler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);

  if (url.pathname === "/api/tasks" && req.method === "GET") {
    sendJson(res, 200, listTasks());
    return;
  }

  if (url.pathname === "/api/tasks" && req.method === "POST") {
    const body = await readBody(req);
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) {
      sendJson(res, 400, { error: "Falta el título" });
      return;
    }
    sendJson(res, 201, addTask(title));
    return;
  }

  const doneMatch = url.pathname.match(/^\/api\/tasks\/(\d+)\/done$/);
  if (doneMatch && req.method === "POST") {
    const task = completeTask(Number(doneMatch[1]));
    if (!task) {
      sendJson(res, 404, { error: "No existe la tarea" });
      return;
    }
    sendJson(res, 200, task);
    return;
  }

  const idMatch = url.pathname.match(/^\/api\/tasks\/(\d+)$/);
  if (idMatch && req.method === "DELETE") {
    const ok = deleteTask(Number(idMatch[1]));
    if (!ok) {
      sendJson(res, 404, { error: "No existe la tarea" });
      return;
    }
    sendJson(res, 200, { deleted: true });
    return;
  }

  if (url.pathname === "/" && req.method === "GET") {
    const html = await readFile(join(publicDir, "index.html"), "utf-8");
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
    return;
  }

  sendJson(res, 404, { error: "No encontrado" });
}

export function createTaskyServer(): Server {
  return createServer((req, res) => {
    requestHandler(req, res).catch((err: unknown) => {
      console.error(err);
      if (!res.headersSent) {
        sendJson(res, 500, { error: "Error del servidor" });
      }
    });
  });
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  createTaskyServer().listen(PORT, () => {
    console.log(`tasky web en http://localhost:${PORT}`);
  });
}

import { createServer, type Server } from "node:http";
import { computeFine } from "./fines.js";

export function startServer(port = 3000): Server {
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", `http://localhost:${port}`);
    if (url.pathname !== "/fine") {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    const days = Number(url.searchParams.get("days") ?? 0);
    const value = Number(url.searchParams.get("value") ?? 0);
    const fine = computeFine(days, value);
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ days, value, fine }));
  });
  server.listen(port);
  return server;
}

if (process.argv[1] === import.meta.filename) startServer();

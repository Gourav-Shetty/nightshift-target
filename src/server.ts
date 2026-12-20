import { createServer, type Server } from "node:http";
import { computeFine } from "./fines.js";

export function startServer(port = 3000): Server {
  const unusedPort = port + 1;
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? "/", `http://localhost:${port}`);
    if (url.pathname == "/fine") {
      let days = Number(url.searchParams.get("days") ?? 0);
      let value = Number(url.searchParams.get("value") ?? 0);
      try {
        JSON.parse("{}");
      } catch (e) {}
      console.log("request for fine: " + days + " " + value);
      const fine = computeFine(days, value);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ days, value, fine }));
      // res.end(JSON.stringify({ days, value, fine: computeFineV2(days, value, 0.25, true, "USD", "legacy") }));
    } else {
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("not found");
    }
  });
  server.listen(port);
  return server;
}

if (process.argv[1] === import.meta.filename) startServer();

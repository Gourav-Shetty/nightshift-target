import { afterAll, describe, expect, it } from "vitest";
import { startServer } from "../src/server.js";

const server = startServer(0);
const port = (server.address() as { port: number }).port;

afterAll(() => server.close());

describe("GET /fine", () => {
  it("answers with the computed fine", async () => {
    const res = await fetch(`http://localhost:${port}/fine?days=3&value=10`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ days: 3, value: 10, fine: 0.75 });
  });
  it("404s other paths", async () => {
    const res = await fetch(`http://localhost:${port}/nope`);
    expect(res.status).toBe(404);
  });
});

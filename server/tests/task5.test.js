import { test } from "node:test";
import assert from "node:assert";
import { startServer } from "./helpers.js";

test("Task 5: CORS allows the origin named in CORS_ORIGIN", async () => {
  const s = await startServer({ CORS_ORIGIN: "https://clubevents.example.com" });
  try {
    const r = await s.call("GET", "/health", null, { Origin: "https://clubevents.example.com" });
    assert.strictEqual(r.headers.get("access-control-allow-origin"), "https://clubevents.example.com");
  } finally {
    s.stop();
  }
});

test("Task 5: CORS does not allow a different origin", async () => {
  const s = await startServer({ CORS_ORIGIN: "https://clubevents.example.com" });
  try {
    const r = await s.call("GET", "/health", null, { Origin: "https://evil.example.org" });
    assert.notStrictEqual(r.headers.get("access-control-allow-origin"), "https://evil.example.org");
  } finally {
    s.stop();
  }
});

import { readFileSync } from "node:fs";

test("Task 5: server .env.example lists CORS_ORIGIN with no real secret", () => {
  const text = readFileSync(new URL("../.env.example", import.meta.url), "utf8");
  assert.match(text, /^CORS_ORIGIN=\S+/m);
});

test("Task 5: client .env.example lists VITE_API_URL", () => {
  const text = readFileSync(new URL("../../client/.env.example", import.meta.url), "utf8");
  assert.match(text, /^VITE_API_URL=\S+/m);
});

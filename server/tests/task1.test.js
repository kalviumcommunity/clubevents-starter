import { test, before, after } from "node:test";
import assert from "node:assert";
import { startServer } from "./helpers.js";

let s;
before(async () => { s = await startServer(); });
after(() => s.stop());

test("Task 1: POST /events with an empty title returns 400 with field errors", async () => {
  const r = await s.call("POST", "/events", { title: "", capacity: 10 });
  assert.strictEqual(r.status, 400);
  assert.ok(Array.isArray(r.json.errors) && r.json.errors.length >= 1);
  assert.ok(r.json.errors.some((e) => e.path === "title"));
});

test("Task 1: POST /events with capacity 0 returns 400", async () => {
  const r = await s.call("POST", "/events", { title: "Quiz", capacity: 0 });
  assert.strictEqual(r.status, 400);
  assert.ok(r.json.errors.some((e) => e.path === "capacity"));
});

test("Task 1: POST /events with capacity 'abc' returns 400", async () => {
  const r = await s.call("POST", "/events", { title: "Quiz", capacity: "abc" });
  assert.strictEqual(r.status, 400);
});

test("Task 1: a valid POST /events returns 201 and the new event", async () => {
  const r = await s.call("POST", "/events", { title: "Quiz Night", capacity: 15 });
  assert.strictEqual(r.status, 201);
  assert.strictEqual(r.json.title, "Quiz Night");
  assert.strictEqual(r.json.capacity, 15);
  assert.ok(r.json.id);
});

test("Task 1: GET /events/:id returns the event", async () => {
  const r = await s.call("GET", "/events/1");
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.json.id, 1);
});

test("Task 1: GET /events/:id for a missing event returns 404", async () => {
  const r = await s.call("GET", "/events/99999");
  assert.strictEqual(r.status, 404);
  assert.strictEqual(r.json.error, "Event not found");
});

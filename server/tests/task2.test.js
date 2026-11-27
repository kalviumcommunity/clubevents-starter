import { test, before, after } from "node:test";
import assert from "node:assert";
import { startServer } from "./helpers.js";

let s;
before(async () => { s = await startServer(); });
after(() => s.stop());

test("Task 2: GET /events defaults to page 1, limit 3", async () => {
  const r = await s.call("GET", "/events");
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.json.page, 1);
  assert.strictEqual(r.json.limit, 3);
  assert.strictEqual(r.json.data.length, 3);
  assert.ok(r.json.total >= 8);
});

test("Task 2: page 2 returns the next rows", async () => {
  const p1 = await s.call("GET", "/events?page=1&limit=3");
  const p2 = await s.call("GET", "/events?page=2&limit=3");
  assert.strictEqual(p2.json.page, 2);
  assert.notStrictEqual(p1.json.data[0].id, p2.json.data[0].id);
  assert.strictEqual(p2.json.data[0].id, p1.json.data[2].id + 1);
});

test("Task 2: category filter narrows data and total", async () => {
  const r = await s.call("GET", "/events?category=music&limit=10");
  assert.ok(r.json.data.length >= 2);
  assert.ok(r.json.data.every((e) => e.category === "music"));
  assert.strictEqual(r.json.total, r.json.data.length);
});

test("Task 2: registering adds a registration and one seat", async () => {
  const before = (await s.call("GET", "/events/3")).json.seatsTaken;
  const r = await s.call("POST", "/events/3/register", { name: "Asha" });
  assert.strictEqual(r.status, 201);
  assert.strictEqual(r.json.name, "Asha");
  const after = (await s.call("GET", "/events/3")).json.seatsTaken;
  assert.strictEqual(after, before + 1);
});

test("Task 2: registering for a full event returns 409 and changes nothing", async () => {
  const r = await s.call("POST", "/events/6/register", { name: "Late" });
  assert.strictEqual(r.status, 409);
  const e = (await s.call("GET", "/events/6")).json;
  assert.strictEqual(e.seatsTaken, 2);
});

test("Task 2: registering for a missing event returns 404", async () => {
  const r = await s.call("POST", "/events/99999/register", { name: "X" });
  assert.strictEqual(r.status, 404);
});

test("Task 2: a failed write rolls back the seat (transaction)", async () => {
  // name is required by the database; a missing name makes the second write fail
  const before = (await s.call("GET", "/events/7")).json.seatsTaken;
  const r = await s.call("POST", "/events/7/register", {});
  assert.ok(r.status >= 400);
  const after = (await s.call("GET", "/events/7")).json.seatsTaken;
  assert.strictEqual(after, before);
});

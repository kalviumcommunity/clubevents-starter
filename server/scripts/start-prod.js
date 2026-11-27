// Provided. Waits for the database, applies migrations, then starts the API.
import { spawnSync, spawn } from "node:child_process";

for (let attempt = 1; attempt <= 20; attempt++) {
  const r = spawnSync("npx", ["prisma", "migrate", "deploy"], { stdio: "inherit" });
  if (r.status === 0) break;
  if (attempt === 20) process.exit(1);
  console.log(`Database not ready (attempt ${attempt}). Retrying in 2s...`);
  await new Promise((resolve) => setTimeout(resolve, 2000));
}
spawn("node", ["src/server.js"], { stdio: "inherit" }).on("exit", (code) => process.exit(code));

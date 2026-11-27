import { spawn } from "node:child_process";

// Starts the real server on a free port and returns a small fetch helper.
export async function startServer(env = {}) {
  const port = 4100 + Math.floor(Math.random() * 800);
  const child = spawn("node", ["src/server.js"], {
    env: { ...process.env, PORT: String(port), ...env },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const base = `http://localhost:${port}`;
  for (let i = 0; i < 50; i++) {
    try {
      const r = await fetch(base + "/health");
      if (r.ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  const call = async (method, path, body, headers = {}) => {
    const res = await fetch(base + path, {
      method,
      headers: { "Content-Type": "application/json", ...headers },
      body: body ? JSON.stringify(body) : undefined,
    });
    let json = null;
    try { json = await res.json(); } catch {}
    return { status: res.status, json, headers: res.headers };
  };
  return { call, stop: () => child.kill() };
}

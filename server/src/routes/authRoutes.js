import { Router } from "express";

// Provided. A simple in-memory login and refresh used by the client in Task 3.
const router = Router();
const refreshTokens = new Set();
let counter = 0;

function newAccessToken() {
  counter += 1;
  return `access-${counter}`;
}

router.post("/login", (req, res) => {
  const refresh = `refresh-${Date.now()}`;
  refreshTokens.add(refresh);
  res.cookie("refreshToken", refresh, { httpOnly: true, sameSite: "lax" });
  res.json({ accessToken: newAccessToken() });
});

router.post("/refresh", (req, res) => {
  const cookie = (req.headers.cookie || "").split("refreshToken=")[1];
  if (!cookie || !refreshTokens.has(cookie.split(";")[0])) {
    return res.status(401).json({ error: "Refresh token invalid" });
  }
  res.json({ accessToken: newAccessToken() });
});

export default router;

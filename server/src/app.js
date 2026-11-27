import express from "express";
import cors from "cors";
import eventRoutes from "./routes/eventRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// TODO Task 5a: allow only the origin named in the CORS_ORIGIN environment variable.
// Right now every origin is allowed. Use cors({ origin: ..., credentials: true }).
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/auth", authRoutes);
app.use("/events", eventRoutes);

app.use(errorHandler);

export default app;

import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Role endpoint (server-side role lookup using Firebase Admin)
  // POST /api/role expects Authorization: Bearer <idToken>
  try {
    // lazy import to avoid loading admin SDK when not configured
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { handleRole } = require("./routes/auth");
    app.post("/api/role", handleRole);
  } catch (err) {
    console.warn("Could not register /api/role route", err);
  }

  return app;
}

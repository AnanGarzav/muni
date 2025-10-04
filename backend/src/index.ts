import express from "express";
import cors from "cors";
import "dotenv/config";

import authRouter from "./routes/auth";
import usersRouter from "./routes/users";
import paymentsRouter from "./routes/payments";
import reservationsRouter from "./routes/reservations";
import documentsRouter from "./routes/documents";

const app = express();

// CORS: permite peticiones del frontend (Next.js) en desarrollo
app.use(cors({ origin: ["http://localhost:3000"] }));
app.use(express.json());

// Rutas (por ahora apuntan a stubs sencillos)
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);
app.use("/api/payments", paymentsRouter);
app.use("/api/reservations", reservationsRouter);
app.use("/api/documents", documentsRouter);

// Ruta de salud para comprobar que el servidor vive
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "muni-api", time: new Date().toISOString() });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));

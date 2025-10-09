import "dotenv/config";
import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
app.use(express.json());

const allowOrigin = process.env.ALLOW_ORIGIN ?? "http://localhost:3000";
app.use(cors({ origin: allowOrigin }));

// Prisma
const prisma = new PrismaClient();

// Health
app.get("/api/v1/health", (_req, res) => {
  res.json({ ok: true, service: "backend", time: new Date().toISOString() });
});

// Listar servicios (tarifas)
app.get("/api/v1/services", async (_req, res) => {
  try {
    const servicios = await prisma.service.findMany({
      orderBy: [{ tipo: "asc" }, { anio: "desc" }]
    });
    // Convertir Decimal a string para JSON
    const data = servicios.map((s) => ({ ...s, tarifa: s.tarifa.toString() }));
    res.json({ ok: true, data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "INTERNAL_ERROR" });
  }
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});

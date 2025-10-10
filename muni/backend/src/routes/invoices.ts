import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const router = Router();
const prisma = new PrismaClient();

const bodySchema = z.object({
  dpi: z.string().min(5).max(25),
  nombre: z.string().min(2).max(120),
  telefono: z.string().min(6).max(30).optional(),
  direccion: z.string().max(200).optional(),
  tipo: z.enum(["ornato", "canon_agua"]),
  anio: z.number().int().gte(2000).lte(2100)
});

function genCode(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const date = `${String(d.getFullYear()).slice(-2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `INV-${date}-${rand}`;
}

router.post("/", async (req, res) => {
  try {
    const parsed = bodySchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ ok: false, error: "VALIDATION_ERROR", details: parsed.error.flatten() });
    }
function serializeInvoice(inv: any) {
  return {
    ...inv,
    amount: inv.amount.toString(),
    service: { ...inv.service, tarifa: inv.service.tarifa.toString() }
  };
}

// LISTAR boletas (opcionalmente filtrar por ?dpi= y/o ?anio=)
router.get("/", async (req, res) => {
  try {
    const { dpi, anio } = req.query;
    const where: any = {};
    if (dpi) where.citizen = { dpi: String(dpi) };
    if (anio) where.service = { anio: Number(anio) };

    const invoices = await prisma.invoice.findMany({
      where,
      include: { citizen: true, service: true },
      orderBy: { id: "desc" },
      take: 50
    });

    res.json({ ok: true, data: invoices.map(serializeInvoice) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "INTERNAL_ERROR" });
  }
});

// DETALLE por code
router.get("/:code", async (req, res) => {
  try {
    const invoice = await prisma.invoice.findUnique({
      where: { code: req.params.code },
      include: { citizen: true, service: true }
    });
    if (!invoice) return res.status(404).json({ ok: false, error: "NOT_FOUND" });

    res.json({ ok: true, data: serializeInvoice(invoice) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "INTERNAL_ERROR" });
  }
});


    const { dpi, nombre, telefono, direccion, tipo, anio } = parsed.data;

    // 1) Buscar tarifa activa del servicio
    const service = await prisma.service.findFirst({
      where: { tipo, anio, activo: true }
    });
    if (!service) return res.status(404).json({ ok: false, error: "SERVICE_NOT_FOUND" });

    // 2) Upsert del ciudadano por DPI
    const citizen = await prisma.citizen.upsert({
      where: { dpi },
      update: { nombre, telefono, direccion },
      create: { dpi, nombre, telefono, direccion }
    });

    // 3) Generar código único de boleta
    let code = genCode();
    for (let i = 0; i < 5; i++) {
      const exists = await prisma.invoice.findUnique({ where: { code } });
      if (!exists) break;
      code = genCode();
    }

    // 4) Crear invoice (monto desde Service.tarifa)
    const invoice = await prisma.invoice.create({
      data: {
        code,
        citizenId: citizen.id,
        serviceId: service.id,
        amount: service.tarifa.toString(),
        status: "EMITIDA"
      },
      include: { citizen: true, service: true }
    });

    // 5) Serializar Decimal a string
    return res.status(201).json({
      ok: true,
      data: {
        ...invoice,
        amount: invoice.amount.toString(),
        service: { ...invoice.service, tarifa: invoice.service.tarifa.toString() }
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "INTERNAL_ERROR" });
  }
});

export default router;

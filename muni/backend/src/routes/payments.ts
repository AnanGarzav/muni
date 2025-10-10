import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const router = Router();
const prisma = new PrismaClient();

// ---- 1) Iniciar "checkout" (mock) ----
const checkoutSchema = z.object({ code: z.string().min(8) });

router.post("/checkout", async (req, res) => {
  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "VALIDATION_ERROR", details: parsed.error.flatten() });
  }
  const { code } = parsed.data;

  const invoice = await prisma.invoice.findUnique({ where: { code } });
  if (!invoice) return res.status(404).json({ ok: false, error: "INVOICE_NOT_FOUND" });
  if (invoice.status !== "EMITIDA") return res.status(422).json({ ok: false, error: "INVOICE_NOT_EMITIDA" });

  const payment = await prisma.payment.create({
    data: {
      invoiceId: invoice.id,
      amount: invoice.amount.toString(),
      status: "PENDING",
      provider: "mock",
    },
  });

  return res.status(201).json({
    ok: true,
    data: {
      paymentId: payment.id,
      status: payment.status,
      next: "POST /api/v1/payments/mock-callback { paymentId, decision: 'APPROVED'|'DECLINED' }",
    },
  });
});

// ---- 2) Mock callback del proveedor ----
const callbackSchema = z.object({
  paymentId: z.number().int().positive(),
  decision: z.enum(["APPROVED", "DECLINED"]),
});

router.post("/mock-callback", async (req, res) => {
  const parsed = callbackSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "VALIDATION_ERROR", details: parsed.error.flatten() });
  }
  const { paymentId, decision } = parsed.data;

  const result = await prisma.$transaction(async (tx) => {
    const pay = await tx.payment.findUnique({ where: { id: paymentId } });
    if (!pay) return { ok: false, code: 404, error: "PAYMENT_NOT_FOUND" } as const;

    if (pay.status !== "PENDING") {
      return { ok: true, code: 200, data: { ...pay, amount: pay.amount.toString(), idempotent: true } } as const;
    }

    const updated = await tx.payment.update({
      where: { id: paymentId },
      data: { status: decision },
    });

    if (decision === "APPROVED") {
      await tx.invoice.update({
        where: { id: updated.invoiceId },
        data: { status: "PAGADA", paidAt: new Date() },
      });
    }

    return { ok: true, code: 200, data: { ...updated, amount: updated.amount.toString() } } as const;
  });

  if (!result.ok) return res.status(result.code).json({ ok: false, error: result.error });
  return res.status(result.code).json({ ok: true, data: result.data });
});

// ---- 3) Consultar pago por id ----
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ ok: false, error: "INVALID_ID" });

  const pay = await prisma.payment.findUnique({
    where: { id },
    include: { invoice: { include: { service: true, citizen: true } } },
  });
  if (!pay) return res.status(404).json({ ok: false, error: "NOT_FOUND" });

  return res.json({
    ok: true,
    data: {
      ...pay,
      amount: pay.amount.toString(),
      invoice: {
        ...pay.invoice,
        amount: pay.invoice.amount.toString(),
        service: { ...pay.invoice.service, tarifa: pay.invoice.service.tarifa.toString() },
      },
    },
  });
});

export default router;

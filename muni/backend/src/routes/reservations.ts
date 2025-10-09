import { Router } from "express";
const router = Router();

// temporal: prueba
router.get("/", (_req, res) => res.json({ reservations: [] }));

export default router;

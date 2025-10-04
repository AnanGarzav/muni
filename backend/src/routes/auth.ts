import { Router } from "express";
const router = Router();

// temporal: prueba
router.get("/", (_req, res) => res.json({ auth: "ok" }));

export default router;

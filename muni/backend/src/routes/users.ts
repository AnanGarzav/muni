import { Router } from "express";
const router = Router();

// temporal: prueba
router.get("/", (_req, res) => res.json({ users: [] }));

export default router;

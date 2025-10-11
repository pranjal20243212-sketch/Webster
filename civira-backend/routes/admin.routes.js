// routes/admin.routes.js
import { Router } from "express";
import { listUsers } from "../controllers/admin.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";

const router = Router();

router.get("/users", requireAuth, requireRole("admin"), listUsers);

export default router;

// routes/official.routes.js
import { Router } from "express";
import { listComplaints, updateStatus } from "../controllers/complaint.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";

const router = Router();

router.get("/complaints", requireAuth, requireRole("officer"), listComplaints);
router.patch("/complaints/:id/status", requireAuth, requireRole("officer"), updateStatus);

export default router;

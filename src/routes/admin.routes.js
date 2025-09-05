import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { listLoans, approveLoan, rejectLoan } from "../controllers/admin.controller.js";

const router = Router();
router.get("/loans", auth("ADMIN"), listLoans);
router.patch("/loans/:id/approve", auth("ADMIN"), approveLoan);
router.patch("/loans/:id/reject", auth("ADMIN"), rejectLoan);

export default router;

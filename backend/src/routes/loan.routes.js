import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { applyLoan, getUserLoans, getLoanById, repayNext } from "../controllers/loan.controller.js";

const router = Router();
router.post("/apply", auth("USER"), applyLoan);
router.get("/", auth("USER"), getUserLoans);
router.get("/:id", auth("USER"), getLoanById);
router.post("/:id/repay", auth("USER"), repayNext);

export default router;

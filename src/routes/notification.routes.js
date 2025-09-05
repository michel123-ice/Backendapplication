import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { myNotifications, markRead } from "../controllers/notification.controller.js";

const router = Router();
router.get("/", auth(), myNotifications); // any logged in user
router.patch("/:id/read", auth(), markRead);

export default router;

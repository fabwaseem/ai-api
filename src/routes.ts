import { Router } from "express";
import { authGuard } from "./guards/auth.guard";
import { adobeMeta, stockPrompt } from "./Controllers/chat";

const router = Router();

router.post("/stock-prompt", authGuard, stockPrompt);
router.post("/adobe-meta", authGuard, adobeMeta);

export default router;

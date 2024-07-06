import { Router } from "express";
import { authGuard } from "./guards/auth.guard";
import { adobeMeta, stockPrompt } from "./Controllers/chat";
import { generateApiKey } from "./Controllers/apiKey";

const router = Router();

router.post("/stock-prompt", authGuard, stockPrompt);
router.post("/adobe-meta", authGuard, adobeMeta);
router.post("/key", generateApiKey);

export default router;

import { Router } from "express";
import { authGuard } from "./guards/auth.guard";
import { adobeMeta, imageDescription, stockPrompt } from "./Controllers/chat";
import { generateApiKey } from "./Controllers/apiKey";
import { adminGuard } from "./guards/admin.guard";

const router = Router();

router.post("/stock-prompt", authGuard, stockPrompt);
router.post("/adobe-meta", authGuard, adobeMeta);
router.post("/describe", authGuard, imageDescription);
router.post("/key", adminGuard, generateApiKey);

export default router;

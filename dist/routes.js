"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_guard_1 = require("./guards/auth.guard");
const chat_1 = require("./Controllers/chat");
const router = (0, express_1.Router)();
router.post("/stock-prompt", auth_guard_1.authGuard, chat_1.stockPrompt);
router.post("/adobe-meta", auth_guard_1.authGuard, chat_1.adobeMeta);
exports.default = router;
//# sourceMappingURL=routes.js.map
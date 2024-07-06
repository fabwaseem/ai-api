"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adobeMeta = exports.stockPrompt = void 0;
const utils_1 = require("../lib/utils");
const prompts_1 = require("../lib/prompts");
const stockPrompt = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { keyword, model } = req.body;
    if (!keyword) {
        return res.status(400).json({
            success: false,
            message: "Keyword is required",
        });
    }
    const data = yield (0, utils_1.generateResponse)({
        model,
        prompt: (0, prompts_1.stockImagePrompt)(keyword),
    });
    if (!data.success) {
        return res.status(Number(data.code || 500)).json({
            message: data.message,
            success: false,
        });
    }
    else {
        return res.status(200).json(data);
    }
});
exports.stockPrompt = stockPrompt;
const adobeMeta = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { keyword, model } = req.body;
    if (!keyword) {
        return res.status(400).json({
            success: false,
            message: "Keyword is required",
        });
    }
    const data = yield (0, utils_1.generateResponse)({
        model,
        prompt: (0, prompts_1.adobeMetaPrompt)(keyword),
        json: true,
    });
    if (!data.success) {
        return res.status(Number(data.code || 500)).json({
            message: data.message,
            success: false,
        });
    }
    else {
        return res.status(200).json(data);
    }
});
exports.adobeMeta = adobeMeta;
//# sourceMappingURL=chat.js.map
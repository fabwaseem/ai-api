"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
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
exports.verifyApiKey = exports.generateResponse = void 0;
const openai_1 = __importStar(require("openai"));
const openai = new openai_1.default({
    apiKey: process.env.OPENAI_API_KEY,
});
const generateResponse = (_a) => __awaiter(void 0, [_a], void 0, function* ({ model = "gpt-3.5-turbo", prompt, json = false, }) {
    try {
        const chatCompletion = yield openai.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: prompt,
                },
            ],
            model,
            response_format: { type: json ? "json_object" : "text" },
        });
        let completion = chatCompletion.choices[0].message.content;
        if (json) {
            completion = JSON.parse("" + completion);
        }
        return {
            success: true,
            completion,
            model,
            usage: chatCompletion.usage,
        };
    }
    catch (error) {
        if (error instanceof openai_1.APIError) {
            return {
                success: false,
                message: error.message,
                code: error.code,
            };
        }
        return {
            success: false,
            message: "Some thing went wrong, please try again",
            code: 500,
        };
    }
});
exports.generateResponse = generateResponse;
const verifyApiKey = (key) => {
    return key === process.env.API_KEY;
};
exports.verifyApiKey = verifyApiKey;
//# sourceMappingURL=utils.js.map
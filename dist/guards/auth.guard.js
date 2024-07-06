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
exports.authGuard = void 0;
const statusCode_constants_1 = require("../lib/statusCode.constants");
const utils_1 = require("../lib/utils");
const authGuard = (request, response, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const header = (_a = request.headers) === null || _a === void 0 ? void 0 : _a.authorization;
        if (!header)
            return response
                .status(statusCode_constants_1.statusCodes.unauthorized)
                .json({ message: "Authorization header is missing" });
        const tokenParts = header.split(" ");
        if (tokenParts.length !== 2 || tokenParts[0] !== "Bearer")
            return response
                .status(statusCode_constants_1.statusCodes.unauthorized)
                .json({ error: "Invalid token format" });
        const token = tokenParts[1];
        if (!token)
            return response
                .status(statusCode_constants_1.statusCodes.unauthorized)
                .json({ message: "Access token is missing" });
        const verified = (0, utils_1.verifyApiKey)(token);
        if (!verified)
            return response
                .status(statusCode_constants_1.statusCodes.unauthorized)
                .json({ message: "Unauthorized" });
        return next();
    }
    catch (error) {
        response
            .status(statusCode_constants_1.statusCodes.internalServerError)
            .json({ message: "Invalid access token" });
    }
});
exports.authGuard = authGuard;
//# sourceMappingURL=auth.guard.js.map
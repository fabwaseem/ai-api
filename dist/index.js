"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/index.ts
const body_parser_1 = __importDefault(require("body-parser"));
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./routes"));
const statusCode_constants_1 = require("./lib/statusCode.constants");
const http_errors_1 = __importDefault(require("http-errors"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const port = 7800;
app.use(body_parser_1.default.json());
app.use((0, cors_1.default)());
app.use("/api", routes_1.default);
app.use((request, response, next) => next((0, http_errors_1.default)(statusCode_constants_1.statusCodes.notFound)));
app.use(({ status, message }, request, response, next) => response
    .status(status || statusCode_constants_1.statusCodes.internalServerError)
    .json({ status, message }));
app.get("/", (req, res) => {
    res.send("Hello, TypeScript with Express!");
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map
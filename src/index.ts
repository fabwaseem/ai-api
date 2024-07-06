// src/index.ts
import bodyParser from "body-parser";
import express, { NextFunction, Request, Response } from "express";
import router from "./routes";
import { statusCodes } from "./lib/statusCode.constants";
import createHttpError from "http-errors";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(cors());

app.use("/api", router);

app.use((request, response, next) =>
  next(createHttpError(statusCodes.notFound))
);
app.use(
  (
    { status, message }: { status: number; message: string },
    request: Request,
    response: Response,
    next: NextFunction
  ) =>
    response
      .status(status || statusCodes.internalServerError)
      .json({ status, message })
);

app.get("/", (req, res) => {
  res.send("Hello, TypeScript with Express!");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

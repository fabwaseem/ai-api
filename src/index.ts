import bodyParser from "body-parser";
import express, { NextFunction, Request, Response } from "express";
import router from "./routes";
import { statusCodes } from "./lib/statusCode.constants";
import createHttpError from "http-errors";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI as string)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000,
});

app.use(limiter);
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

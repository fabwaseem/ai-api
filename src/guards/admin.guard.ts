import { NextFunction, Request, Response } from "express";
import { statusCodes } from "../lib/statusCode.constants";

export const adminGuard = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      return response
        .status(statusCodes.unauthorized)
        .json({ message: "Authorization header is missing" });
    }

    const [username, password] = Buffer.from(authHeader.split(" ")[1], "base64")
      .toString()
      .split(":");

    if (username !== process.env.ADMIN_USERNAME) {
      return response
        .status(statusCodes.unauthorized)
        .json({ message: "Invalid credentials" });
    }

    const passwordMatch = password === process.env.ADMIN_PASSWORD_HASH;

    if (!passwordMatch) {
      return response
        .status(statusCodes.unauthorized)
        .json({ message: "Invalid credentials" });
    }

    next();
  } catch (error) {
    response
      .status(statusCodes.internalServerError)
      .json({ message: "Error authenticating admin" });
  }
};

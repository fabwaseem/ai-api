import { NextFunction, Request, Response } from "express";
import { statusCodes } from "../lib/statusCode.constants";
import { verifyApiKey } from "../lib/utils";


export const authGuard = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const header = request.headers?.authorization;
    if (!header)
      return response
        .status(statusCodes.unauthorized)
        .json({ message: "Authorization header is missing" });

    const tokenParts = header.split(" ");
    if (tokenParts.length !== 2 || tokenParts[0] !== "Bearer")
      return response
        .status(statusCodes.unauthorized)
        .json({ error: "Invalid token format" });

    const token = tokenParts[1];
    if (!token)
      return response
        .status(statusCodes.unauthorized)
        .json({ message: "Access token is missing" });

    const verified = verifyApiKey(token);

    if (!verified)
      return response
        .status(statusCodes.unauthorized)
        .json({ message: "Unauthorized" });

    return next();
  } catch (error) {
    response
      .status(statusCodes.internalServerError)
      .json({ message: "Invalid access token" });
  }
};

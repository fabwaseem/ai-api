import { NextFunction, Request, Response } from "express";
import { statusCodes } from "../lib/statusCode.constants";
import { verifyApiKey } from "../lib/utils";

export const authGuard = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const apiKey = request.header("X-API-Key");
    if (!apiKey) {
      return response
        .status(statusCodes.unauthorized)
        .json({ message: "API key is missing" });
    }

    const verificationResult = await verifyApiKey(apiKey);

    if (!verificationResult.isValid) {
      return response
        .status(statusCodes.unauthorized)
        .json({ message: verificationResult.message });
    }

    // Attach the API key to the request for potential later use
    (request as any).apiKey = apiKey;

    return next();
  } catch (error) {
    console.error("Error verifying API key", error);
    response
      .status(statusCodes.internalServerError)
      .json({ message: "Error verifying API key" });
  }
};

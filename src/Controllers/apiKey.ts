import { Request, Response } from "express";
import { generateRandomKey } from "../lib/utils";
import ApiKey from "../models/ApiKey";

export const generateApiKey = async (req: Request, res: Response) => {
  const { totalLimit } = req.body;
  if (!totalLimit) {
    return res.status(400).json({ error: "Total limit is required" });
  }
  try {
    const newKey = generateRandomKey();
    const apiKey = new ApiKey({
      key: newKey,
      totalLimit,
    });
    await apiKey.save();
    res.json({ apiKey: newKey });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate API key" });
  }
};

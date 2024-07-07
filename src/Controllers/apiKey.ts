import { Request, Response } from "express";
import { generateRandomKey } from "../lib/utils";
import ApiKey from "../models/ApiKey";

export const generateApiKey = async (req: Request, res: Response) => {
  const { name, totalLimit } = req.body;
  if (!totalLimit) {
    return res.status(400).json({ error: "Total limit is required" });
  }
  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }
  if (totalLimit < 1) {
    return res.status(400).json({ error: "Total limit must be at least 1" });
  }
  try {
    const newKey = generateRandomKey();
    const apiKey = new ApiKey({
      name,
      key: newKey,
      totalLimit,
    });
    await apiKey.save();
    res.json({ apiKey: newKey });
  } catch (error) {
    console.error("Error generating API key", error);
    res.status(500).json({ error: "Failed to generate API key" });
  }
};

import { Request, Response } from "express";
import { generateResponse } from "../lib/utils";
import { adobeMetaPrompt, stockImagePrompt } from "../lib/prompts";

export const stockPrompt = async (req: Request, res: Response) => {
  const { keyword, model } = req.body;

  if (!keyword) {
    return res.status(400).json({
      success: false,
      message: "Keyword is required",
    });
  }

  const data = await generateResponse({
    model,
    prompt: stockImagePrompt(keyword),
  });

  if (!data.success) {
    return res.status(Number(data.code || 500)).json({
      message: data.message,
      success: false,
    });
  } else {
    return res.status(200).json(data);
  }
};
export const adobeMeta = async (req: Request, res: Response) => {
  const { keyword, model } = req.body;
  if (!keyword) {
    return res.status(400).json({
      success: false,
      message: "Keyword is required",
    });
  }

  const data = await generateResponse({
    model,
    prompt: adobeMetaPrompt(keyword),
    json: true,
  });

  if (!data.success) {
    return res.status(Number(data.code || 500)).json({
      message: data.message,
      success: false,
    });
  } else {
    return res.status(200).json(data);
  }
};

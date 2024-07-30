import { Request, Response } from "express";
import { generateResponse, generateVisionResponse } from "../lib/utils";
import {
  adobeMetaPrompt,
  imageDescriptionPrompt,
  stockImagePrompt,
} from "../lib/prompts";
import ApiKey from "../models/ApiKey";

interface CustomRequest extends Request {
  apiKey?: string;
  openAiApiKey?: string;
}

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
    return res.status(500).json({
      message: data.message,
      success: false,
    });
  } else {
    return res.status(200).json(data);
  }
};
export const adobeMeta = async (req: CustomRequest, res: Response) => {
  const { keyword, imageBase64, model } = req.body;
  const key = req.apiKey;
  const openAiApiKey = req.openAiApiKey;

  if (!keyword && !imageBase64) {
    return res.status(400).json({
      success: false,
      message: "Keyword or image is required",
    });
  }

  if (imageBase64) {
    const imageData = await generateVisionResponse({
      model,
      prompt: imageDescriptionPrompt(),
      base64: imageBase64,
    });

    const apiKey = await ApiKey.findOne({ key });
    apiKey.usageCount += 1;
    apiKey.lastUsed = new Date();
    await apiKey.save();

    if (!imageData.success) {
      return res.status(500).json({
        message: imageData.message,
        success: false,
      });
    } else {
      const data = await generateResponse({
        model,
        prompt: adobeMetaPrompt(imageData.completion),
        json: true,
      });

      if (!data.success) {
        return res.status(500).json({
          message: data.message,
          success: false,
        });
      } else {
        data.usage.prompt_tokens += imageData.usage.prompt_tokens;
        data.usage.completion_tokens += imageData.usage.completion_tokens;
        data.usage.total_tokens += imageData.usage.total_tokens;
        const newData = {
          ...data,
          imageDescription: imageData.completion,
        };
        return res.status(200).json(newData);
      }
    }
  } else {
    const data = await generateResponse({
      model,
      prompt: adobeMetaPrompt(keyword),
      json: true,
      apiKey: openAiApiKey,
    });

    if (!data.success) {
      return res.status(Number(data.code || 500)).json({
        message: data.message,
        success: false,
      });
    } else {
      return res.status(200).json(data);
    }
  }
};

export const imageDescription = async (req: Request, res: Response) => {
  const { imageBase64, model } = req.body;
  if (!imageBase64) {
    return res.status(400).json({
      success: false,
      message: "Image base64 is required",
    });
  }

  const data = await generateVisionResponse({
    model,
    prompt: imageDescriptionPrompt(),
    base64: imageBase64,
  });

  if (!data.success) {
    return res.status(500).json({
      message: data.message,
      success: false,
    });
  } else {
    return res.status(200).json(data);
  }
};

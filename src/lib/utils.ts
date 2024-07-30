import OpenAI, { APIError, OpenAIError } from "openai";
import { v4 as uuidv4 } from "uuid";
import ApiKey from "../models/ApiKey";

export const generateResponse = async ({
  model = "gpt-3.5-turbo",
  prompt,
  json = false,
  apiKey,
}: {
  model: string;
  prompt: string;
  json?: boolean;
  apiKey?: string;
}) => {
  try {
    const openai = new OpenAI({
      apiKey: apiKey ? apiKey : process.env.OPENAI_API_KEY,
    });

    const chatCompletion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: prompt,
        },
      ],
      model,
      response_format: { type: json ? "json_object" : "text" },
    });
    let completion = chatCompletion.choices[0].message.content;
    if (json) {
      completion = JSON.parse("" + completion);
    }
    return {
      success: true,
      completion,
      model,
      usage: chatCompletion.usage,
    };
  } catch (error) {
    console.error("Error generating response", error);
    if (error instanceof APIError) {
      return {
        success: false,
        message: error.message,
        code: error.status,
      };
    }
    return {
      success: false,
      message: "Some thing went wrong, please try again",
      code: 500,
    };
  }
};
export const generateVisionResponse = async ({
  model = "gpt-4o",
  prompt,
  base64,
  json = false,
  apiKey,
}: {
  model?: string;
  prompt: string;
  base64: string;
  json?: boolean;
  apiKey?: string;
}) => {
  try {
    const openai = new OpenAI({
      apiKey: apiKey ? apiKey : process.env.OPENAI_API_KEY,
    });
    const chatCompletion = await openai.chat.completions.create({
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt,
            },
            {
              type: "image_url",
              image_url: {
                url: "data:image/jpeg;base64," + base64,
                detail: "low",
              },
            },
          ],
        },
      ],
      model,
      response_format: { type: json ? "json_object" : "text" },
    });
    let completion = chatCompletion.choices[0].message.content;
    if (json) {
      completion = JSON.parse("" + completion);
    }
    return {
      success: true,
      completion,
      model,
      usage: chatCompletion.usage,
    };
  } catch (error) {
    console.error("Error generating response", error);
    if (error instanceof APIError) {
      return {
        success: false,
        message: error.message,
        code: error.status,
      };
    }
    return {
      success: false,
      message: "Some thing went wrong, please try again",
      code: 500,
    };
  }
};

export interface ApiKeyVerificationResult {
  isValid: boolean;
  message?: string;
}

export const verifyApiKey = async (
  key: string
): Promise<ApiKeyVerificationResult> => {
  const apiKey = await ApiKey.findOne({ key });
  if (!apiKey) {
    return { isValid: false, message: "Invalid API key" };
  }

  if (!apiKey.active) {
    return {
      isValid: false,
      message: "API key is diabled, please contact admin",
    };
  }

  if (apiKey.usageCount >= apiKey.totalLimit) {
    return { isValid: false, message: "API usage limit exceeded" };
  }

  apiKey.usageCount += 1;
  apiKey.lastUsed = new Date();
  await apiKey.save();

  return { isValid: true };
};

export const generateRandomKey = (): string => {
  return uuidv4();
};

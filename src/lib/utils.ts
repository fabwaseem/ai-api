import OpenAI, { APIError, OpenAIError } from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateResponse = async ({
  model = "gpt-3.5-turbo",
  prompt,
  json = false,
}: {
  model: string;
  prompt: string;
  json?: boolean;
}) => {
  try {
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
    if (error instanceof APIError) {
      return {
        success: false,
        message: error.message,
        code: error.code,
      };
    }
    return {
      success: false,
      message: "Some thing went wrong, please try again",
      code: 500,
    };
  }
};

export const verifyApiKey = (key: string) => {
  return key === process.env.API_KEY;
};

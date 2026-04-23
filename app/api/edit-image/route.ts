import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
// import * as fs from "node:fs";

function getMimeType(dataUrl: string): string {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z+]+);base64,/);

  return match ? match[1] : "image/png";
}

function cleanBase64Image(dataUrl: string): string {
  return dataUrl.replace(/^data:(.*);base64,/, "");
}

export async function POST(request: Request) {
  const { imageBase64, prompt, userFiles, aspectRatio, maskBase64, apiKey } =
    await request.json();

  const aiApiKey = apiKey || process.env.GEMINI_API_KEY;
  if (!aiApiKey) {
    return NextResponse.json(
      { message: "API key is missing." },
      { status: 400 },
    );
  }

  const ai = new GoogleGenAI({ apiKey: aiApiKey });

  const parts = [
    {
      text: prompt,
    },
    {
      inlineData: {
        mimeType: getMimeType(imageBase64), //todo : make this type dynamic
        data: cleanBase64Image(imageBase64), //remove data:(.*);base64
      },
    },
  ];

  if (maskBase64) {
    parts.push({
      inlineData: {
        mimeType: "image/png",
        data: cleanBase64Image(maskBase64),
      },
    });
  }

  if (userFiles && Array.isArray(userFiles) && userFiles.length) {
    const processFiles = userFiles.map((file) => ({
      inlineData: {
        mimeType: getMimeType(file.url),
        data: cleanBase64Image(file.url),
      },
    }));

    parts.push(...processFiles);
  }
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    // model: "gemini-3-pro-image-preview",
    contents: parts,
    ...(aspectRatio && {
      config: {
        imageConfig: {
          aspectRatio,
        },
      },
    }),
  });

  const content = response?.candidates?.[0]?.content;

  if (content?.parts) {
    for (const part of content.parts) {
      if (part.text) {
        // console.log(part.text);
      } else if (part.inlineData) {
        const imageData = part.inlineData.data;

        return NextResponse.json({
          result: `data:image/png;base64,${imageData}`,
        });
      }
    }
  }

  return NextResponse.json({ message: "Failed to generate the result." });
}

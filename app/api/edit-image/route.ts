import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

function getMimeType(dataUrl: string): string {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z+]+);base64,/);

  return match ? match[1] : "image/png";
}

function cleanBase64Image(dataUrl: string): string {
  return dataUrl.replace(/^data:(.*);base64,/, "");
}

export async function POST(request: Request) {
  const { imageBase64, prompt } = await request.json();

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  /* 
    const imagePath = "path/to/cat_image.png";
    const imageData = fs.readFileSync(imagePath);
    const base64Image = imageData.toString("base64");
  */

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

  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    // model: "gemini-3-pro-image-preview",
    contents: parts,
  });

  const content = response?.candidates?.[0]?.content;

  if (content?.parts) {
    for (const part of content.parts) {
      if (part.text) {
        // console.log(part.text);
      } else if (part.inlineData) {
        const imageData = part.inlineData.data;
        // const buffer = Buffer.from(imageData as string, "base64");
        // fs.writeFileSync("gemini-native-image.png", buffer);
        // console.log("Image saved as gemini-native-image.png");
        return NextResponse.json({
          result: `data:image/png;base64,${imageData}`,
        });
      }
    }
  }

  return NextResponse.json({ message: "Failed to generate the result." });
}

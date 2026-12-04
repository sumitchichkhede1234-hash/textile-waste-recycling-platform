
import { Request, Response } from "express";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const analyzeTextileWaste = async (req: Request, res: Response) => {
  try {
    const description = req.body.description || "";
    const imageFile = req.file;

    if (!description && !imageFile) {
      return res.status(400).json({
        message: "Please provide a description or upload an image",
      });
    }

    if (!ai) {
      return res.status(500).json({
        message: "Gemini API key is missing in environment variables",
      });
    }

    const prompt = `
You are an AI assistant for textile waste recycling.

Analyze the uploaded textile image and user description.
Suggest the most likely textile waste category from:
Cotton, Polyester, Denim, Wool, Mixed, Other, Unknown.

Describe only the visible condition:
Clean, Dirty, Damaged, or Unknown.

Return ONLY valid JSON in this format:
{
  "suggestedCategory": "Cotton",
  "visibleCondition": "Damaged",
  "description": "Brief visual explanation",
  "confidence": "Medium"
}

Do not claim exact fibre composition from an image.
If uncertain, use Unknown.
User description: ${description || "No description provided"}
`;

    const contents: any[] = [prompt];

    if (imageFile) {
      contents.push({
        inlineData: {
          data: imageFile.buffer.toString("base64"),
          mimeType: imageFile.mimetype,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents,
    });

    const resultText = response.text || "";
    const cleanedText = resultText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const analysis = JSON.parse(cleanedText);

    return res.status(200).json({
      message: "Gemini textile analysis completed",
      analysis,
      aiPowered: true,
      note: "AI suggestions are preliminary. Exact textile composition is not verified.",
    });
  } catch (error) {
    console.error("AI analysis error:", error);
    return res.status(500).json({
      message: "AI analysis failed. Please try again.",
    });
  }
};

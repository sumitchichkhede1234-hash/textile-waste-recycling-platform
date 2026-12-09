
import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY missing in .env");
}

const ai = new GoogleGenAI({
  apiKey: apiKey || "",
});

router.post("/scan", async (req, res) => {
  try {
    const { image, mimeType } = req.body;

    if (!image || !mimeType) {
      return res.status(400).json({
        error: "Image and mimeType are required",
      });
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(mimeType)) {
      return res.status(400).json({
        error: "Unsupported image type",
      });
    }

    const prompt = `
You are a textile waste quality inspector.

Analyze the provided textile image carefully.

Identify:
1. Fabric type: Cotton, Denim, Polyester, Silk, Wool,
   Linen, Nylon, Rayon, Mixed or Unknown.
2. Damage status: Good, Minor Stains, Torn, Holes,
   Worn Out, Faded, Burnt or Deformed.
3. Damage percentage: estimated visual damage from 0 to 100.
4. Recommended platform role:
   If damage is below 20%, recommend Buyer User.
   If damage is 20% or more, recommend Recycler User.
5. Recycling suggestion: practical short recommendation.

If the image is not textile or is unclear, identify that
and avoid making up material details.

Damage percentage is a visual estimate, not a lab measurement.

Return JSON with these fields:
{
  "fabric_type": "Cotton",
  "damage_status": "Minor Stains",
  "damage_percentage": 15,
  "recommended_for": "Buyer User",
  "recycling_suggestion": "Reuse or upcycle after suitable cleaning"
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: image,
                mimeType,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;

    if (!text) {
      return res.status(502).json({
        error: "Gemini returned an empty response",
      });
    }

    const result = JSON.parse(text);

    return res.json(result);
  } catch (error) {
    console.error("Gemini textile scan error:", error);

    return res.status(500).json({
      error: "Gemini textile analysis failed",
    });
  }
});

export default router;

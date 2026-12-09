
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function scanTextileImage(
  base64Image: string,
  mimeType: string
) {
  const prompt = `
You are a textile waste quality inspector.

Analyze this fabric image and return JSON with:

1. fabric_type: Cotton, Denim, Polyester, Silk, Wool,
   Linen, Nylon, Rayon, Mixed or Unknown
2. damage_status: Good, Minor Stains, Torn, Holes,
   Worn Out, Faded, Burnt or Deformed
3. damage_percentage: estimated 0 to 100
4. recommended_for: Buyer User or Recycler User
5. recycling_suggestion: short useful recommendation

If damage is below 20%, recommend Buyer User.
If damage is 20% or above, recommend Recycler User.

If the image is unclear or not textile, state that
clearly. Do not pretend the visual estimate is exact.

Return only valid JSON.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: [
      {
        role: "user",
        parts: [
          { text: prompt },
          {
            inlineData: {
              data: base64Image,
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
    throw new Error("Gemini returned an empty response");
  }

  return JSON.parse(text);
}

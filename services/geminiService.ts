
import { GoogleGenAI, Type } from "@google/genai";
import { WishResponse } from "../types";

export const generatePersonalizedWish = async (name: string): Promise<WishResponse | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a deeply meaningful and sophisticated 2026 birthday greeting for "${name}". 
      The person is highly respected and admired. 
      The style should be a blend of modern poetic elegance and sincere warmth.
      Ensure the response is a JSON object with: 
      - poem (4-6 lines of evocative poetry)
      - heartfeltMessage (2 paragraphs of deep appreciation)
      - futureVision (A short inspiring note for the year 2026)`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            poem: { type: Type.STRING },
            heartfeltMessage: { type: Type.STRING },
            futureVision: { type: Type.STRING }
          },
          required: ["poem", "heartfeltMessage", "futureVision"]
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text) as WishResponse;
    }
  } catch (error) {
    console.error("AI Generation Error:", error);
  }
  return null;
};


import { GoogleGenAI } from "@google/genai";

export const getSmartInsights = async (prompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are an expert luxury resort manager. Provide brief, actionable business insights based on the POS data provided. Use professional yet approachable tone."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate insights at this moment.";
  }
};

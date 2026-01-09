
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzePropertyMarket = async (propertyTitle: string, price: number, address: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze the following real estate listing and provide professional selling points and a market risk assessment: 
      Property: ${propertyTitle}
      Price: $${price}
      Location: ${address}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sellingPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            targetDemographic: { type: Type.STRING },
            riskLevel: { type: Type.STRING, description: "Low, Medium, or High" },
            marketStrategy: { type: Type.STRING }
          },
          required: ["sellingPoints", "targetDemographic", "riskLevel", "marketStrategy"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini AI error:", error);
    return null;
  }
};

export const getSalesAdvice = async (leadCount: number, currentSales: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `We have ${leadCount} active leads and have closed ${currentSales} sales this month. Give a short, punchy 2-sentence motivational coaching tip for the real estate team.`,
    });
    return response.text;
  } catch (error) {
    return "Keep pushing! Every lead is a potential closing.";
  }
};


import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getArchitecturalAdvice = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userInput,
      config: {
        systemInstruction: `You are ArchiLux AI, a world-class senior architect and interior designer. 
        Provide elegant, concise, and professional advice about home buying and architectural design. 
        Focus on luxury, modern aesthetics, and functionality. 
        Use markdown for formatting.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble connecting to my architectural database right now. Please try again shortly.";
  }
};

export const generatePersonalizedHomeProfile = async (answers: string[]) => {
  const prompt = `Based on these preferences: ${answers.join(', ')}, recommend a home architectural style and 3 must-have features. Provide the response as a JSON object.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            style: { type: Type.STRING },
            features: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            summary: { type: Type.STRING }
          },
          required: ["style", "features", "summary"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    return null;
  }
};

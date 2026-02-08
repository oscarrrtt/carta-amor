
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a short, romantic poem or PS based on user input in Brazilian Portuguese
 */
export const generateLovePoem = async (userText: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: A boyfriend wrote this to his Brazilian girlfriend for Valentine's Day: "${userText}".
      Task: Write a very short, highly romantic, and poetic Post Scriptum (max 4 lines) in Brazilian Portuguese that complements his message. 
      Do not repeat what he said, enhance the emotion. Make it sound elegant and modern. Only return the poem text.`,
      config: {
        temperature: 0.9,
        topP: 0.95,
      },
    });

    return response.text?.trim() || "Você é o meu sol, minha lua e todas as minhas estrelas.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Meu amor por você transcende as palavras e o próprio tempo.";
  }
};

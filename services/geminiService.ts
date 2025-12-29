
import { GoogleGenAI } from "@google/genai";
import { PromptConfig } from "../types";

export const optimizePromptWithGemini = async (content: string, config: PromptConfig) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are an expert Prompt Engineer for Opal AI. 
    Your goal is to refine and optimize LLM prompts for clarity, accuracy, and token efficiency.
    When given a prompt, rewrite it to be more structured, using markdown where appropriate, and ensure constraints are explicit.
    Maintain any {{variable_names}} exactly as they appear.
  `;

  try {
    const response = await ai.models.generateContent({
      model: config.model,
      contents: `Please refine the following prompt:\n\n${content}`,
      config: {
        systemInstruction,
        temperature: 0.3, // Lower temp for more deterministic refinement
        topP: 0.8,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Optimization Error:", error);
    throw error;
  }
};

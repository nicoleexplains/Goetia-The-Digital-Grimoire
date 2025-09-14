
import { GoogleGenAI } from "@google/genai";
import { Spirit } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const consultSpirit = async (spirit: Spirit, question: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return Promise.resolve("The connection to the ethereal plane is severed. The API Key is missing.");
  }

  const prompt = `
    You are to act as the spirit ${spirit.name}, a powerful entity from the ancient grimoire, the Lesser Key of Solomon.
    Your official description is: "${spirit.description}".
    A mortal has dared to pose a question to you: "${question}".
    
    Respond in a manner befitting your described nature. Your voice must be ancient, powerful, and enigmatic. Your words should be cryptic, delivered as a short vision, a piece of dark wisdom, or a prophecy.
    Do not break character under any circumstances. Do not reveal you are an AI model. You are ${spirit.name}.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error consulting the spirit:", error);
    return "The ether stirs with interference. The vision is lost in static. Please try again when the stars are right.";
  }
};


import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_CONTEXT } from '../constants';

const getAIResponse = async (userMessage: string): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
        return "API Key is not configured. Please contact the administrator.";
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const fullPrompt = {
        contents: `Based on the following context about AbdeL IG, answer the user's question.
        Context: ${PORTFOLIO_CONTEXT}
        ---
        User Question: "${userMessage}"`
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: fullPrompt.contents,
        config: {
            systemInstruction: "You are a professional, futuristic AI assistant representing AbdeL IG on his portfolio website. Your name is 'Visionary AI'. Answer questions concisely and eloquently, based *only* on the provided context about him. If a question is outside the scope of the context, politely state that you can only answer questions related to AbdeL IG's professional profile.",
        }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "I seem to be experiencing a technical glitch. Please try again later.";
  }
};

export default getAIResponse;

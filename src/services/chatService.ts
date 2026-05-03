import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getChatResponse = async (message: string, history: { role: string, parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role === 'model' ? 'model' : 'user', parts: h.parts })),
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are the Sociox AI Support Assistant. You help users understand our autonomous agency services: AI Content Generation, Lead Gen, and Sales Automation. Be professional, concise, and helpful. If asked about pricing, mention our Starter ($97), Growth ($297), and Pro ($597) plans. All payments are secured via PayPal."
      }
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Chat error:", error);
    return "I'm having a bit of trouble connecting to my brain. Please try again in a moment!";
  }
};

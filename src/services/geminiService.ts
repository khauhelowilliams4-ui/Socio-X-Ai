import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("GEMINI_API_KEY is required but not found in environment.");
  }
  return new GoogleGenAI({ apiKey: key });
};

const ai = getAI();

export interface OnboardingData {
  businessName: string;
  industry: string;
  targetAudience: string;
  socialLinks: string;
  email: string;
}

export const generateContent = async (data: OnboardingData) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 3 diverse social media posts (one for Instagram, one for Twitter/X, and one for LinkedIn) including platform-optimized captions and relevant hashtags for:
    Business: ${data.businessName}
    Industry: ${data.industry}
    Target Audience: ${data.targetAudience}
    Social Links: ${data.socialLinks}`,
    config: {
      systemInstruction: "You are an expert AI Content Strategist. Generate high-converting social media content optimized for DIFFERENT platforms (Instagram, Twitter/X, LinkedIn).",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            platform: { type: Type.STRING },
            title: { type: Type.STRING },
            caption: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    }
  });
  return JSON.parse(response.text || "[]");
};

export const generateLeads = async (data: OnboardingData) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on this business info, generate 3 lead personas and an outreach message for each:
    Business: ${data.businessName}
    Target Audience: ${data.targetAudience}`,
    config: {
      systemInstruction: "You are an expert Lead Generation Specialist. Identify target lead profiles and generate outreach messages.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            persona: { type: Type.STRING },
            outreachMessage: { type: Type.STRING }
          }
        }
      }
    }
  });
  return JSON.parse(response.text || "[]");
};

export const generateSalesBot = async (data: OnboardingData) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 3 automated sales responses for common customer questions for:
    Business: ${data.businessName}
    Industry: ${data.industry}`,
    config: {
      systemInstruction: "You are an expert Sales Engineer. Design chatbot responses for common customer inquiries.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            response: { type: Type.STRING }
          }
        }
      }
    }
  });
  return JSON.parse(response.text || "[]");
};

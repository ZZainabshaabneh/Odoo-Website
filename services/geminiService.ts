import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let aiClient: GoogleGenAI | null = null;

const getClient = (): GoogleGenAI => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: API_KEY });
  }
  return aiClient;
};

export const generateOdooAnswer = async (question: string): Promise<string> => {
  try {
    if (!API_KEY) {
      return "عذراً، لا يمكنني الإجابة الآن. مفتاح API مفقود.";
    }

    const ai = getClient();
    
    // Using gemini-2.5-flash for fast, efficient responses
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: "أنت خبير استشاري في نظام Odoo ERP. تتخصص في ميزات Odoo 18 والتدريب الوظيفي والأساسيات التقنية. قدم إجابات مختصرة ومفيدة واحترافية باللغة العربية.",
        temperature: 0.7,
      }
    });

    return response.text || "لم أتمكن من إنشاء إجابة في الوقت الحالي.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، واجهت خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى لاحقاً.";
  }
};
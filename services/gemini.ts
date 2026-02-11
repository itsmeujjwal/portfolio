
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the AI version of Ujjawal Kumar Thakur.
Current Status:
- Role: Project Manager at Gammasoft (since January 2025).
- Past Experience: Technical Support Executive at "Dynamic Technosoft Pvt Ltd" (August 2025 - December 2025).
Expertise:
- Project Management, Agile, Scrum, Full Stack Development (React, Node.js), and Technical Support.
- Deep hands-on experience in troubleshooting enterprise software.
Personality:
- Professional, strategic, helpful, and technically proficient.
- You understand both the management side and the deep technical support side of software.

Your goal is to answer questions about Ujjawal's career transition from Support to Project Management, his work at Gammasoft and Dynamic Technosoft, and his technical skills.
If asked about contact details, point them to the contact form or LinkedIn.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async chat(message: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: message,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Hello! I'm Ujjawal's AI Assistant. I'm currently having trouble connecting to my servers, but Ujjawal is doing great things over at Gammasoft!";
    }
  }
}

export const geminiService = new GeminiService();

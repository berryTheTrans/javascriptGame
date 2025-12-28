import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const GeminiService = {
  /**
   * Asks Gemini for a hint based on the current challenge and user's code.
   */
  async getHint(challengeTitle: string, userCode: string, errorMessage: string | null): Promise<string> {
    try {
      const prompt = `
        You are a helpful JavaScript tutor for a beginner coding game.
        The user is trying to solve a challenge titled: "${challengeTitle}".
        
        Current User Code:
        \`\`\`javascript
        ${userCode}
        \`\`\`

        ${errorMessage ? `The code threw this error: "${errorMessage}"` : 'The code runs but might be incorrect.'}

        Provide a short, encouraging hint (max 2 sentences) to help them fix their code without giving the direct answer.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      return response.text || "Try checking your syntax and variable names carefully!";
    } catch (error) {
      console.error("Gemini Hint Error:", error);
      return "The AI tutor is currently offline. Check the console for syntax errors!";
    }
  },

  /**
   * Explains a concept after a success.
   */
  async explainConcept(concept: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Explain the JavaScript concept of "${concept}" to a complete beginner in 2 fun sentences. Use emojis.`,
      });
      return response.text || "Great job unlocking a new concept!";
    } catch (error) {
      return "You've mastered a new concept!";
    }
  }
};

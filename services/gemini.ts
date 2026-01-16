
import { GoogleGenAI, Type } from "@google/genai";
import { Activity } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePatterns = async (activities: Activity[]) => {
  if (activities.length < 5) return "Log more activities to get AI insights!";

  const prompt = `
    Analyze the following baby activity logs for a newborn and provide 3-4 concise, helpful insights or patterns.
    Look for correlations between feeding and sleep, frequency of diaper changes, or crying triggers.
    
    Activities (last 50):
    ${JSON.stringify(activities.slice(0, 50))}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a supportive, expert pediatric nurse consultant. Provide empathetic, evidence-based insights based on logs. Be concise and use bullet points.",
        temperature: 0.7,
      },
    });

    return response.text || "No insights found today. Keep logging!";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Insights are currently unavailable. Please try again later.";
  }
};

export const suggestSchedule = async (activities: Activity[], babyName: string) => {
    const prompt = `
    Based on ${babyName}'s activity logs, suggest a possible routine or schedule for the next 24 hours.
    
    Logs:
    ${JSON.stringify(activities.slice(0, 30))}
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                systemInstruction: "You are an expert baby sleep and routine specialist. Create a flexible, age-appropriate schedule based on the baby's recent history.",
                temperature: 0.5,
            }
        });
        return response.text || "Keep logging to generate a personalized schedule.";
    } catch (e) {
        return "Unable to generate schedule at this time.";
    }
}

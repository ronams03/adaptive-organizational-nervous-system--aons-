
import { GoogleGenAI, Type } from "@google/genai";
import type { GeminiResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateAONSResponse = async (scenario: string): Promise<GeminiResponse | null> => {
  if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
    return {
        immediateReflexes: ["Demo Mode: Gemini API key not configured."],
        workflowAdaptations: ["In a live environment, AONS would autonomously reshape workflows based on this input."],
        culturalImpact: "Real-time cultural pulse would be analyzed to predict and mitigate impacts on team morale."
    };
  }

  try {
    const prompt = `
      You are the core intelligence of the Adaptive Organizational Nervous System (AONS).
      An event has been detected: "${scenario}".

      Based on your core functions (Emotional Pulse Sensing, Autonomous Workflow Morphing, Predictive Organizational Reflexes, and Ethical Governance), provide a structured response detailing the micro-interventions and adaptations.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            immediateReflexes: {
              type: Type.ARRAY,
              description: "A list of 2-3 immediate, automated actions AONS will take to mitigate risks or capitalize on opportunities.",
              items: { type: Type.STRING },
            },
            workflowAdaptations: {
              type: Type.ARRAY,
              description: "A list of 2-3 dynamic changes to team structures, communication channels, or processes.",
              items: { type: Type.STRING },
            },
            culturalImpact: {
              type: Type.STRING,
              description: "A concise analysis of the predicted impact on organizational morale, collaboration, and psychological safety."
            },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse: GeminiResponse = JSON.parse(jsonText);
    return parsedResponse;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return null;
  }
};

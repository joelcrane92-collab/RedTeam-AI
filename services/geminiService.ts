import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenericPart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      // Remove the data URL prefix (e.g., "data:audio/mp3;base64," or "data:application/pdf;base64,")
      const base64Content = base64Data.split(',')[1];
      resolve({
        inlineData: {
          data: base64Content,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    transcript: {
      type: Type.ARRAY,
      description: "A transcript of the speech OR text content of the slides.",
      items: {
        type: Type.OBJECT,
        properties: {
          speaker: { type: Type.STRING, description: "For audio: 'Presenter'/'Audience'. For PDF: 'Slide Content'." },
          text: { type: Type.STRING, description: "The spoken text or slide text." },
          timestamp: { type: Type.STRING, description: "Time offset (MM:SS) OR 'Slide X'." }
        },
        required: ["speaker", "text", "timestamp"]
      }
    },
    sentiment: {
      type: Type.ARRAY,
      description: "Impact/Credibility score over time or per slide.",
      items: {
        type: Type.OBJECT,
        properties: {
          time: { type: Type.STRING, description: "Time offset (MM:SS) OR 'Slide X'." },
          score: { type: Type.INTEGER, description: "Credibility/Impact score from 0 to 100." },
          label: { type: Type.STRING, description: "Short description of the reaction (e.g., 'Compelling', 'Weak Argument')." }
        },
        required: ["time", "score", "label"]
      }
    },
    redTeam: {
      type: Type.OBJECT,
      description: "Critical feedback based on the presentation.",
      properties: {
        strongPoints: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of 3 aspects where the argument was ironclad."
        },
        vulnerabilities: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of 3 critical flaws, logical gaps, or weak points in the narrative."
        }
      },
      required: ["strongPoints", "vulnerabilities"]
    }
  },
  required: ["transcript", "sentiment", "redTeam"]
};

export const analyzeSalesCall = async (file: File): Promise<AnalysisResult> => {
  try {
    const filePart = await fileToGenericPart(file);
    const isPdf = file.type === 'application/pdf';

    let prompt = "";

    if (isPdf) {
      prompt = `
      Analyze this PDF presentation deck.
      You are a ruthless "Red Team" AI analyst designed to simulate a critical investor, skepticism-heavy board member, or academic peer reviewer.
      
      1. Extract content: Convert the deck into a linear format. For 'speaker', use 'Slide Content' or the section title. For 'timestamp', use 'Slide 1', 'Slide 2', etc.
      2. Analyze the "Credibility & Impact" per slide. Score it 0-100 where 100 is undeniable/captivating and 0 is confusing/weak.
      3. Create a "Red Team Report" with:
         - 3 "Ironclad Arguments" (strongPoints): Where was the logic or evidence undeniable?
         - 3 "Critical Vulnerabilities" (vulnerabilities): Where are the holes? Point out logical fallacies, missing data, vague value props, or poor visual communication.
      `;
    } else {
      prompt = `
      Analyze this audio recording of a presentation or pitch.
      You are a ruthless "Red Team" AI analyst designed to simulate a critical investor, skepticism-heavy board member, or academic peer reviewer.
      
      1. Generate a transcript. Identify the 'Presenter' and any 'Q&A' interactions if present.
      2. Analyze the "Credibility & Impact" level throughout the talk. Provide a data point roughly every 10-30 seconds. Score it 0-100 where 100 is undeniable/captivating and 0 is confusing/weak.
      3. Create a "Red Team Report" with:
         - 3 "Ironclad Arguments" (strongPoints): Where was the logic or delivery undeniable?
         - 3 "Critical Vulnerabilities" (vulnerabilities): Where are the holes? Point out logical fallacies, missing data, vague value props, or boring sections.
      `;
    }

    const response = await genAI.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        role: 'user',
        parts: [
            filePart,
            { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are a critical, high-level strategic advisor. Do not sugarcoat feedback. Focus on logic, clarity, and persuasion.",
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response generated from Gemini");
    }

    const result = JSON.parse(jsonText) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Error analyzing presentation:", error);
    throw error;
  }
};
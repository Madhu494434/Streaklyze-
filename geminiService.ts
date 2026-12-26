
import { GoogleGenAI, Type } from "@google/genai";
import { Task, DailyLog, UserStats } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDailyBriefing = async (tasks: Task[], logs: DailyLog[], stats: UserStats) => {
  const model = 'gemini-3-pro-preview';
  const prompt = `
    As Streaklyze Core Intelligence, analyze this specific student scenario:
    - Subjects: ${tasks.map(t => t.subject).join(', ')}
    - Available Time: 3 hours/day
    - Exam Date: 20 days away
    - Stats: ${JSON.stringify(stats)}
    - Recent History: ${JSON.stringify(logs)}
    - Status: Missed yesterday, high load last week.
    
    Generate a structured intelligence report with:
    1. Today's study schedule (3 hours max, prioritizing well-being and breaks).
    2. Streak status analysis (supportive tone about the miss).
    3. Burnout risk assessment (based on high load last week).
    4. A concise motivational recovery alert.

    Format the response as a valid JSON object with these keys: schedule, streakStatus, burnoutAssessment, burnoutRiskScore, recoveryAlert.
  `;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            schedule: { type: Type.STRING },
            streakStatus: { type: Type.STRING },
            burnoutAssessment: { type: Type.STRING },
            burnoutRiskScore: { type: Type.NUMBER },
            recoveryAlert: { type: Type.STRING }
          },
          required: ["schedule", "streakStatus", "burnoutAssessment", "burnoutRiskScore", "recoveryAlert"]
        }
      }
    });
    return JSON.parse(result.text || '{}');
  } catch (error) {
    console.error("Error generating briefing:", error);
    return null;
  }
};

export const generateSchedule = async (tasks: Task[], preferences: string) => {
  const model = 'gemini-3-pro-preview';
  const prompt = `
    As Streaklyze Core Intelligence, generate a personalized study schedule.
    Current Tasks: ${JSON.stringify(tasks)}
    Student Preferences: ${preferences}
    
    Prioritize:
    1. Mental well-being (include breaks).
    2. Achievable blocks (max 90 mins).
    3. High priority tasks first.
    
    Format the output as a clear markdown list with time slots.
  `;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.7,
        thinkingConfig: { thinkingBudget: 2000 }
      }
    });
    return result.text;
  } catch (error) {
    console.error("Error generating schedule:", error);
    return "I couldn't generate a schedule right now. Please try again later.";
  }
};

export const analyzeBurnout = async (logs: DailyLog[]) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `
    Analyze these study logs for signs of burnout: ${JSON.stringify(logs)}
    Look for patterns in mood drops, decreasing tasks completed, or excessive hours.
    
    Return a JSON object with:
    - burnoutRisk: number (0-100)
    - assessment: string (brief analysis)
    - suggestion: string (actionable step for well-being)
  `;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            burnoutRisk: { type: Type.NUMBER },
            assessment: { type: Type.STRING },
            suggestion: { type: Type.STRING }
          },
          required: ["burnoutRisk", "assessment", "suggestion"]
        }
      }
    });
    return JSON.parse(result.text || '{}');
  } catch (error) {
    console.error("Error analyzing burnout:", error);
    return { burnoutRisk: 0, assessment: "Data unavailable", suggestion: "Keep monitoring your rhythm." };
  }
};

export const getRecoveryPlan = async (brokenStreak: number, reason: string) => {
  const model = 'gemini-3-pro-preview';
  const prompt = `
    The student's streak of ${brokenStreak} days just broke. Reason: ${reason}.
    Create a supportive, non-judgmental recovery plan to get them back on track without overwhelming them.
    Focus on small, achievable wins.
  `;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.8
      }
    });
    return result.text;
  } catch (error) {
    return "It's okay to miss a day! Let's just pick one small task to do today to start fresh.";
  }
};

export const getQuickMotivation = async (stats: UserStats) => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Generate a short, snappy, student-friendly motivational alert for Streaklyze. 
  Current streak: ${stats.currentStreak} days. 
  Consistency Score: ${stats.consistencyScore}%. 
  Tone: Supportive and intelligent. 2 sentences max.`;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: prompt
    });
    return result.text;
  } catch (error) {
    return "You're doing great! Progress is better than perfection.";
  }
};

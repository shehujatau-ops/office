
import { GoogleGenAI } from "@google/genai";
import { Project, Donor } from "../types";

export const generateImpactReport = async (projects: Project[], donors: Donor[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const projectSummary = projects.map(p => `- ${p.title}: ${p.beneficiariesCount} beneficiaries reached, budget spent: $${p.spent}`).join('\n');
  const donorTotal = donors.reduce((acc, d) => acc + d.totalDonated, 0);

  const prompt = `
    You are an Impact Strategist for the Halima Sa'adiya Foundation. 
    Based on the following data, write a compelling, professional, and compassionate quarterly impact summary for our stakeholders.
    
    Data:
    Total Donations: $${donorTotal}
    Project Successes:
    ${projectSummary}
    
    Structure the report with:
    1. Executive Summary
    2. Key Achievements
    3. Financial Transparency
    4. Future Outlook (brief)
    
    Use a tone that is humble, grateful, and vision-oriented.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Failed to generate report.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI report. Please check your API configuration.";
  }
};

export const generateThankYouNote = async (donorName: string, amount: number): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const prompt = `Write a short, heartfelt thank-you email from the Halima Sa'adiya Foundation to a donor named ${donorName} who just donated $${amount}. Focus on how their contribution helps our mission of rural empowerment and education. Keep it under 150 words.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Failed to generate note.";
  } catch (error) {
    return "Error generating thank you note.";
  }
};

export const analyzeProjectImpact = async (project: Project): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const prompt = `
    Analyze the following NGO project performance for the Halima Sa'adiya Foundation:
    Project: ${project.title}
    Description: ${project.description}
    Budget: $${project.budget}
    Spent: $${project.spent}
    Beneficiaries Reached: ${project.beneficiariesCount}
    Status: ${project.status}

    Provide a concise (3-4 sentences) professional analysis focusing on budget efficiency and impact density (cost per beneficiary). 
    Offer one strategic suggestion for improvement. Tone should be expert and constructive.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Unable to analyze project at this time.";
  } catch (error) {
    return "AI analysis unavailable.";
  }
};

// src/helpers/ragHelper.js

export const medicalKnowledgeBase = [
  {
    keywords: ["fever", "temperature", "hot"],
    advice: "You might have a fever. Drink fluids and rest. If it persists, see a doctor.",
  },
  {
    keywords: ["blood pressure", "bp", "hypertension"],
    advice: "Normal blood pressure is around 120/80 mmHg. Higher values may indicate hypertension.",
  },
  {
    keywords: ["headache", "migraine"],
    advice: "Headaches can be caused by dehydration, stress, or lack of sleep.",
  },
];

export function retrieveRelevantAdvice(userInput) {
  const lower = userInput.toLowerCase();
  for (const entry of medicalKnowledgeBase) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return entry.advice;
    }
  }
  return "I'm not sure, but it might be best to consult a doctor.";
}

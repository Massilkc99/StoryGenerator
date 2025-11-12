import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = import.meta.env.VITE_API_KEY;

if (!apiKey) {
  throw new Error("Clé API VITE_API_KEY non trouvée. Vérifiez votre .env et vos variables d'environnement.");
}

const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateStory = async (prompt: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "Tu es un conteur créatif et talentueux. Ta tâche est d'écrire une histoire courte et engageante en français, basée sur l'invite de l'utilisateur.",
        temperature: 0.8,
      },
    });

    const storyText = response.text;

    if (storyText) {
      return storyText;
    } else {
      throw new Error("L'IA n'a pas pu générer d'histoire. Réessayez.");
    }
  } catch (error) {
    console.error("Erreur API Gemini:", error);
    if (error instanceof Error && error.message.includes('API key')) {
      throw new Error("Clé API invalide ou manquante. Vérifiez vos variables d'environnement.");
    }
    throw new Error("Une erreur est survenue lors de la génération de l'histoire.");
  }
};
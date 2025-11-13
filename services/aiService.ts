
import { GoogleGenAI, Type } from "@google/genai";

// Assume API_KEY is set in the environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const model = 'gemini-2.5-flash';

export const getMovieRecommendationsFromAI = async (query: string): Promise<string[]> => {
  if (!API_KEY) {
    // Return mock data if API key is not available
    console.log("Using mock AI data as API key is missing.");
    if (query.toLowerCase().includes("sci-fi")) {
        return ["The Matrix", "Blade Runner 2049", "Interstellar"];
    }
    return ["Inception", "The Dark Knight", "Pulp Fiction"];
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: `User movie request: "${query}"`,
      config: {
        systemInstruction: `You are an expert movie recommender AI called CineFindAi. Your task is to analyze the user's conversational request and extract a list of relevant movie titles. You must respond ONLY with a JSON object. The JSON object must have a single key "movies" which is an array of up to 6 strings, where each string is a movie title. Do not include the year in the title.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            movies: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
                description: "A movie title"
              }
            }
          }
        }
      }
    });

    const jsonString = response.text;
    const parsed = JSON.parse(jsonString);
    return parsed.movies || [];

  } catch (error) {
    console.error("Error fetching recommendations from AI:", error);
    throw new Error("Failed to get recommendations from the AI. Please try again.");
  }
};

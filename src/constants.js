// export const URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AQ.Ab8RN6Lax2F-t-zpBAfoE-NckEfS_lKUj_9_2caMsi9otA5vGQ";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

export const generateResponse = async (question) => {
    try {

       const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: question
});

        return response.text;

    } catch (error) {

        console.error("Gemini API Error:", error);

        throw error;
    }
};



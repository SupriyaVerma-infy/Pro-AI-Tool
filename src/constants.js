// export const URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AQ.Ab8RN6Lax2F-t-zpBAfoE-NckEfS_lKUj_9_2caMsi9otA5vGQ";




const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const URL =
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${API_KEY}`;
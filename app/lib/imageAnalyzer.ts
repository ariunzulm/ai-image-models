import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

function convertFileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;

      resolve(result.split(",")[1]);
    };
    reader.onerror = (error) => reject(error);
  });
}
export const imageAnalyzer = async (
  image: File | null,
  mineType: string,
): Promise<string> => {
  if (!image) throw new Error("No image provided");

  const data = await convertFileToBase64(image);

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        inlineData: {
          mimeType: mineType,
          data: data,
        },
      },
      { text: "Caption this image." },
    ],
  });
  const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("No response from Gemini");
  return text;
};

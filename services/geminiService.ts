import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateChainsawHero = async (): Promise<string | null> => {
  if (!apiKey) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            text: 'A cinematic, high-quality 3D render of two dinosaurs (a T-Rex and a Triceratops) wearing expensive, tailored navy blue business suits. They are standing in an intimate, wood-paneled corporate boardroom with a mahogany table, looking like a serious board of directors. They are holding chainsaws in a professional, non-threatening manner, as if they are tools of the trade. The lighting is dramatic and warm, with dust motes dancing in the light. Photorealistic, 8k resolution, cinematic composition.'
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: "1K"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Failed to generate hero image:", error);
  }
  return null;
};

export const generatePodcastLogo = async (): Promise<string | null> => {
  if (!apiKey) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            text: 'A modern, abstract logo for a tech company called "Podcast Plus Plus". The design should feature geometric shapes representing sound waves expanding or intersecting. Use a sleek, futuristic color palette of electric blue, neon purple, and dark charcoal. Do NOT use the plus sign symbol (+) or the text "++" in the logo. The design should be clean, vector-like, minimalist, and suitable for a high-end tech startup.'
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Failed to generate podcast logo:", error);
  }
  return null;
};
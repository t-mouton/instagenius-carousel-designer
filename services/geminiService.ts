import { GoogleGenAI, Type } from "@google/genai";
import { GeminiResponse, SlideType } from "../types";

export const generateCarousel = async (topic: string, style: string): Promise<GeminiResponse | null> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    return null;
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Create content for an Instagram Carousel about: "${topic}".
    The style is: "${style}".
    
    Generate 5 to 7 slides.
    Slide 1: Cover (Hook).
    Slides 2-(N-1): Educational Content or List items.
    Last Slide: Call to Action (CTA).
    
    For each slide, provide a 'visualKeyword' (one word) to search for a background image (e.g., 'nature', 'technology', 'office').
    Provide a 'hexColor' suggestion that fits the "${style}" aesthetic (modern=dark/sleek, bold=high contrast, elegant=muted/serif).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            slides: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, enum: [SlideType.COVER, SlideType.CONTENT, SlideType.LIST, SlideType.QUOTE, SlideType.CTA] },
                  title: { type: Type.STRING },
                  subtitle: { type: Type.STRING },
                  content: { type: Type.STRING },
                  visualKeyword: { type: Type.STRING },
                  hexColor: { type: Type.STRING },
                },
                required: ['type', 'title', 'content', 'visualKeyword']
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as GeminiResponse;

  } catch (error) {
    console.error("Error generating carousel:", error);
    return null;
  }
};

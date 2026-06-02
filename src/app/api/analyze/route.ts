import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

// IMPORTANT: Do NOT configure a .env or .env.local file directly in the codebase for this key.
// Ensure you have created a `.env.sample` and the user provides their own key via standard env injection
const geminiToken = process.env.GEMINI_API_KEY;

// Initialize the Google Gen AI client (it will throw if apiKey is missing and not provided in options, but we handle it manually)
const ai = geminiToken ? new GoogleGenAI({ apiKey: geminiToken }) : null;

export async function POST(req: Request) {
  try {
    if (!ai || !geminiToken) {
       return NextResponse.json({ error: "GEMINI_API_KEY is not configured." }, { status: 500 });
    }

    const { image } = await req.json();

    if (!image || typeof image !== "string" || !image.startsWith("data:image/")) {
      return NextResponse.json({ error: "Invalid image data provided." }, { status: 400 });
    }

    // Extract the raw base64 string from the data URL (e.g. "data:image/jpeg;base64,/9j/4AAQ...")
    const base64Data = image.split(",")[1];

    if (!base64Data) {
       return NextResponse.json({ error: "Failed to parse base64 image data." }, { status: 400 });
    }

    const prompt = "You are a professional photography coach analyzing a real-time camera feed. Provide a single, short, actionable instruction (max 5 words) to improve this composition or lighting. For example: 'Move left', 'Tilt up', 'Too dark', 'Perfect composition'. Return ONLY a JSON object exactly matching this schema: { \"instruction\": string }.";

    // Call gemini-2.5-flash using the new @google/genai SDK
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: base64Data,
                mimeType: "image/jpeg",
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      },
    });

    const aiContent = response.text;
    
    if (!aiContent) {
        throw new Error("Empty response from AI model.");
    }

    try {
        const parsed = JSON.parse(aiContent);
        return NextResponse.json(parsed);
    } catch (e) {
        // Fallback if the model didn't return valid JSON despite the instruction
        console.warn("Model did not return valid JSON:", aiContent);
        return NextResponse.json({ instruction: aiContent.substring(0, 30) }); // Trim fallback
    }

  } catch (error: any) {
    let detailedError = "Failed to process image.";
    if (error.message) {
       detailedError = error.message;
    }
    
    console.error("Gemini API Error:", detailedError);
    return NextResponse.json({ error: detailedError }, { status: 500 });
  }
}

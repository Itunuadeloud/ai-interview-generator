import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(req) {
  try {
    const { jobTitle } = await req.json();

    if (!jobTitle || jobTitle.trim() === "") {
      return new Response(JSON.stringify({ error: "Job title is required." }), { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-3.1-pro-preview" });
    
    const prompt = `You are an expert HR manager. Generate exactly 3 thoughtful, specific behavioral interview questions for the role of: ${jobTitle}. Return the output strictly as a JSON array of strings, with no additional markdown, formatting, or commentary. Example format: ["Question 1?", "Question 2?", "Question 3?"]`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();
    
    const questions = JSON.parse(responseText);

    return new Response(JSON.stringify({ questions }), { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return new Response(JSON.stringify({ error: "Failed to generate questions. Please try again." }), { status: 500 });
  }
}
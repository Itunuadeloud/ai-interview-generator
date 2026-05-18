import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

async function listModels() {
  try {
    const models = await genAI.listModels();
    console.log("Available models:");
    models.models.forEach(model => {
      console.log(`- ${model.name}`);
    });
  } catch (error) {
    console.error("Error listing models:", error);
  }
}

listModels();

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
const MODEL_FALLBACKS = ["gemini-3.1-pro-preview"];
const LOCAL_SAMPLE_QUESTIONS = [
  { question: "Tell me about a time you had to adapt quickly to a major change in the workplace." },
  { question: "Describe an occasion when you took ownership of a difficult problem and how you resolved it." },
  { question: "How have you handled a situation where you had to work with a team member who disagreed with your approach?" },
];

function normalizeQuestions(questions) {
  if (Array.isArray(questions)) {
    return questions.map((item) => {
      if (typeof item === "string") {
        return { question: item };
      }
      if (item && typeof item === "object") {
        if (typeof item.question === "string") {
          return item;
        }
        if (typeof item.text === "string") {
          return { question: item.text, focus: item.focus };
        }
      }
      return { question: String(item) };
    });
  }

  return [{ question: String(questions) }];
}

async function generateQuestionsWithModel(modelName, prompt) {
  const model = genAI.getGenerativeModel({ model: modelName });

  return await model.generateContent({
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      temperature: 0.2,
      topP: 0.95,
      maxOutputTokens: 96,
      responseMimeType: "text/plain",
    },
  });
}

export async function POST(req) {
  try {
    const { jobTitle } = await req.json();

    if (!jobTitle || jobTitle.trim() === "") {
      return new Response(JSON.stringify({ error: "Job title is required." }), { status: 400 });
    }

    const safeJobTitle = jobTitle.trim().slice(0, 80);
    const prompt = `You are an expert HR manager. Generate exactly 3 thoughtful, specific behavioral interview questions for the role of: ${safeJobTitle}. Return the output strictly as a JSON array of strings, with no additional markdown, formatting, or commentary. Example format: ["Question 1?", "Question 2?", "Question 3?"]`;

    let lastError;
    for (const modelName of MODEL_FALLBACKS) {
      try {
        const result = await generateQuestionsWithModel(modelName, prompt);
        const responseText = result.response.text().trim();
        const questions = normalizeQuestions(JSON.parse(responseText));

        return new Response(JSON.stringify({ questions, model: modelName }), { status: 200 });
      } catch (error) {
        lastError = error;
        console.warn(`Model ${modelName} failed:`, error?.message || error);

        if (error?.status !== 429 && error?.status !== 404) {
          break;
        }
      }
    }

    const isQuotaError = lastError?.status === 429;
    const errorMessage = isQuotaError
      ? "Google Gemini quota exhausted. Please check your API quota, billing, or try a different model. Returning fallback sample questions."
      : "Google Gemini did not return a supported response. Returning fallback sample questions.";

    console.error("API Error:", lastError);
    return new Response(JSON.stringify({ questions: LOCAL_SAMPLE_QUESTIONS, model: "local-fallback", warning: errorMessage }), { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return new Response(JSON.stringify({ error: "Failed to generate questions. Please try again." }), { status: 500 });
  }
}

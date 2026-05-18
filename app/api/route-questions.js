import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { jobTitle } = await request.json();

    if (!jobTitle || jobTitle.trim().length === 0) {
      return Response.json(
        { error: 'Job title is required' },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Generate 3 thoughtful and specific interview questions for a ${jobTitle} position. 
    
    Requirements:
    - Questions should assess key skills and competencies for this role
    - Make them practical and relevant to real job scenarios
    - Avoid generic questions
    - Format as a JSON array with objects containing "question" and "focus" keys
    
    Return ONLY valid JSON in this format:
    [
      {"question": "...", "focus": "..."},
      {"question": "...", "focus": "..."},
      {"question": "...", "focus": "..."}
    ]`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Parse the JSON response
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from API');
    }

    const questions = JSON.parse(jsonMatch[0]);

    return Response.json({ questions });
  } catch (error) {
    console.error('Error generating questions:', error);
    return Response.json(
      { error: 'Failed to generate interview questions. Please try again.' },
      { status: 500 }
    );
  }
}

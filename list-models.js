const { GoogleGenerativeAI } = require('@google/generative-ai');
const client = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
(async () => {
  try {
    const models = await client.listModels();
    console.log(models.models.map(m => m.name).join('\n'));
  } catch (e) {
    console.error(e);
  }
})();

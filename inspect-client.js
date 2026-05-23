const { GoogleGenerativeAI } = require('@google/generative-ai');
const client = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(client)).sort().join('\n'));
console.log('---');
console.log(Object.keys(client).sort().join('\n'));

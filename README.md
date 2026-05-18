# Interview Question Generator

A simple web application that generates thoughtful interview questions for any job role using Google Gemini API.

## Features

- ✨ Enter a job title and get 3 AI-generated interview questions
- 📊 Clean, responsive UI with loading states
- 🚀 Built with Next.js 16 and React 19
- 🎨 Styled with Tailwind CSS
- 🔒 Privacy-first: No personal data collection

## Prerequisites

- Node.js 18+ installed
- A Google Gemini API key (free tier available at [ai.google.dev](https://ai.google.dev))

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ai-interview-generator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory and add your Gemini API key:

```bash
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## How It Works

1. User enters a job title (e.g., "Customer Success Manager")
2. Click "Generate Questions" to submit the form
3. The application calls the `/api/generate` endpoint
4. Google Gemini API generates 3 behavioral interview questions
5. Questions are displayed with a focus area for each

## Project Structure

```
app/
├── page.js                    # Main UI component
├── layout.js                  # Root layout with metadata
├── api/
│   └── generate/
│       └── route.js          # API endpoint for question generation
└── globals.css               # Global styles
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_GEMINI_API_KEY` | Yes | Your Google Gemini API key |

## Deployment

### Deploy to Vercel

The easiest way to deploy:

1. Push your code to GitHub
2. Connect your repo to [Vercel](https://vercel.com)
3. Add the `NEXT_PUBLIC_GEMINI_API_KEY` environment variable in Vercel settings
4. Deploy automatically on each push

### Deploy to Other Platforms

This Next.js app can be deployed to any platform that supports Node.js (Netlify, Railway, Heroku, etc.). Just ensure the `NEXT_PUBLIC_GEMINI_API_KEY` environment variable is set.

## Technologies

- **Next.js 16** - React framework
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **Google Generative AI** - AI API
- **ESLint** - Code quality

## Privacy & Security

- No personal information is stored or logged
- All API calls are made server-side
- Only generic job titles are processed
- API key is stored securely in environment variables

## Error Handling

The application includes:
- Input validation (empty job title)
- API error handling with user-friendly messages
- Loading states during API calls
- Network error recovery

## Development

### Run linting

```bash
npm run lint
```

### Build for production

```bash
npm run build
```

### Start production server

```bash
npm start
```

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

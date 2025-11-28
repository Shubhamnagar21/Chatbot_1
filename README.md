# Weather Chatbot with Voice Input

A modern chatbot application that combines weather data with AI-powered conversations. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Weather Lookup**: Get real-time weather data for any location or your current location using geolocation
- **AI Chat**: Chat with Google Gemini 2.5 Flash AI for general conversations
- **Voice Input**: Supports both Japanese and English voice recognition using the Web Speech API
- **Markdown Rendering**: AI responses are formatted with proper markdown styling
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Weather API**: OpenWeatherMap API (free tier)
- **AI Model**: Google Gemini 2.5 Flash
- **Voice Recognition**: Web Speech API

## Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenWeatherMap API key (free)
- Google Gemini API key (free)

## Getting Started

### 1. Clone the repository

\`\`\`bash
git clone <repository-url>
cd weather-chatbot
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### 3. Set up environment variables

Copy the `.env.example` file to `.env.local`:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Then fill in your API keys:

- **OPENWEATHERMAP_API_KEY**: Get a free API key at [OpenWeatherMap](https://openweathermap.org/api)
- **GOOGLE_GENERATIVE_AI_API_KEY**: Get a free API key at [Google AI Studio](https://aistudio.google.com/apikey)

### 4. Run the development server

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts          # Gemini AI chat endpoint
│   │   └── weather/
│   │       └── route.ts          # Weather API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page with navigation
├── components/
│   ├── chat-container.tsx        # Chat UI container
│   ├── chat-input.tsx            # Chat input with voice support
│   ├── chat-message.tsx          # Message display with markdown
│   ├── voice-input-button.tsx    # Voice recording button
│   ├── weather-card.tsx          # Weather data display card
│   └── weather-lookup-panel.tsx  # Weather search panel
├── hooks/
│   └── use-voice-recognition.ts  # Voice recognition hook
├── lib/
│   ├── types.ts                  # TypeScript type definitions
│   └── weather-api.ts            # Weather API utilities
└── .env.example                  # Environment variables template
\`\`\`

## API Endpoints

### POST /api/chat

Sends a message to the Gemini AI and returns a response.

**Request Body:**
\`\`\`json
{
  "messages": [
    { "role": "user", "content": "Hello!" }
  ]
}
\`\`\`

### GET /api/weather

Fetches weather data for a location.

**Query Parameters:**
- `location` (string): City name (e.g., "Tokyo")
- `lat` (number): Latitude for coordinates-based lookup
- `lon` (number): Longitude for coordinates-based lookup

## Voice Recognition

The app supports voice input in two languages:
- **Japanese (ja-JP)**: For Japanese speech input
- **English (en-US)**: For English speech input

Click the microphone button and select your preferred language to start speaking.

## License

MIT License

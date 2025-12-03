# AI Resume Analyzer & ATS Booster

An AI-powered resume analysis tool that helps you optimize your resume for Applicant Tracking Systems (ATS). Get instant feedback on your resume's strengths, gaps, and receive suggested bullet points to improve your chances of landing your dream job.

## Features

- **ATS Score Analysis**: Get a score from 0-100 indicating how well your resume is optimized for ATS
- **Strengths Detection**: Identify the strong points in your resume
- **Gap Analysis**: Discover missing skills and areas for improvement
- **Suggested Bullet Points**: Get AI-generated bullet points you can add to your resume
- **Target Role Optimization**: Optionally specify a target role for more tailored feedback

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Provider**: OpenRouter (compatible with Claude, GPT, and other models)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your API key:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
MODEL_ID=google/gemma-3-27b-it:free
```

### 3. Get Your OpenRouter API Key

1. Go to [OpenRouter](https://openrouter.ai/)
2. Sign up or log in
3. Navigate to [API Keys](https://openrouter.ai/keys)
4. Create a new API key
5. Copy the key and paste it in your `.env.local` file

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Changing AI Models

You can switch to different AI models by changing the `MODEL_ID` in your `.env.local` file:

### Free Models
- `google/gemma-3-27b-it:free` (Default)
- `meta-llama/llama-3.2-3b-instruct:free`

### Claude Models (Paid)
- `anthropic/claude-3-haiku` - Fast and cost-effective
- `anthropic/claude-3-sonnet` - Balanced performance
- `anthropic/claude-3-opus` - Most capable

### Other Models
Check [OpenRouter Models](https://openrouter.ai/models) for a full list of available models.

## Security Notice

**IMPORTANT**: Never commit your `.env.local` file or expose your API key!

- The `.env*` files are already in `.gitignore`
- Never hardcode API keys in your code
- Keep your OpenRouter API key secret
- All API calls are made server-side only

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── analyze-resume/
│   │       └── route.ts    # API endpoint for resume analysis
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page component
├── lib/
│   └── openrouter.ts       # OpenRouter API helper
└── types/
    └── index.ts            # TypeScript type definitions
```

## Usage

1. Paste your resume text in the left pane
2. Optionally select a target role
3. Click "Analyze Resume"
4. View your ATS score, strengths, gaps, and suggested improvements
5. Click the copy icon to copy suggested bullet points

## License

MIT

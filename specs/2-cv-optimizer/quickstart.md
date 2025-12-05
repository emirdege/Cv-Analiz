# Quickstart: AI-Powered CV Optimizer & PDF Generator

**Feature Branch**: `2-cv-optimizer`

## Prerequisites

- Node.js 18+ installed
- Existing CV Analyzer project running
- OpenRouter API key configured in `.env`

## Quick Setup

### 1. Install Dependencies

```bash
# PDF generation with Puppeteer
npm install puppeteer-core @sparticuz/chromium-min

# For local development (full Puppeteer)
npm install puppeteer --save-dev
```

### 2. Environment Variables

Add to `.env.local`:
```env
# Existing
OPENROUTER_API_KEY=your_key_here
MODEL_ID=your_model_id

# New (optional, for production)
CHROMIUM_PATH=/path/to/chromium  # If using custom chromium binary
```

### 3. Project Structure

New files to create:
```
src/
├── app/
│   └── api/
│       ├── optimize-cv/
│       │   └── route.ts       # AI optimization endpoint
│       └── generate-pdf/
│           └── route.ts       # PDF generation endpoint
├── components/
│   ├── OptimizedCVView.tsx    # Display optimized CV
│   ├── CVSection.tsx          # Editable CV section
│   └── SkillLevelBar.tsx      # Skill progress bar
├── lib/
│   ├── cv-optimizer.ts        # AI optimization logic
│   ├── pdf-generator.ts       # Puppeteer PDF logic
│   └── cv-template.ts         # HTML template for PDF
└── types/
    └── cv-optimizer.ts        # TypeScript interfaces
```

## Implementation Order

### Step 1: Types (30 min)
Add TypeScript interfaces from `data-model.md` to `src/types/cv-optimizer.ts`

### Step 2: AI Optimization API (2 hours)
Create `/api/optimize-cv/route.ts`:
- Parse CV text
- Call OpenRouter with optimization prompt
- Return structured `OptimizedCV` object

### Step 3: PDF Template (2 hours)
Create `src/lib/cv-template.ts`:
- HTML template with Tailwind classes
- Skill level progress bars
- Professional layout

### Step 4: PDF Generation API (1 hour)
Create `/api/generate-pdf/route.ts`:
- Accept OptimizedCV JSON
- Render HTML template
- Use Puppeteer to generate PDF
- Return PDF buffer

### Step 5: Frontend Components (3 hours)
- OptimizedCVView: Display before/after comparison
- CVSection: Editable sections
- Download button

### Step 6: Page Integration (2 hours)
Update `src/app/page.tsx`:
- Add "Optimize CV" button after analysis
- Show optimized content
- Add "Download PDF" button

## Testing

### Manual Testing Flow

1. **Upload/Enter CV** → Existing functionality
2. **Click "Analyze"** → Get ATS score
3. **Click "Optimize CV"** → AI processes and returns optimized version
4. **Review Changes** → See before/after comparison
5. **Edit if needed** → Modify any section
6. **Click "Download PDF"** → Get professionally formatted PDF

### Test Cases

```bash
# Test optimization API
curl -X POST http://localhost:3000/api/optimize-cv \
  -H "Content-Type: application/json" \
  -d '{"resumeText": "Your CV text here...", "language": "en"}'

# Test PDF generation
curl -X POST http://localhost:3000/api/generate-pdf \
  -H "Content-Type: application/json" \
  -d '{"cv": {...optimizedCV...}}' \
  --output test-cv.pdf
```

## Common Issues

### Puppeteer on Vercel
If deploying to Vercel, use:
```typescript
import chromium from '@sparticuz/chromium-min';
import puppeteerCore from 'puppeteer-core';

const browser = await puppeteerCore.launch({
  args: chromium.args,
  executablePath: await chromium.executablePath(),
  headless: true,
});
```

### Turkish Character Issues
Ensure HTML template includes:
```html
<meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700&display=swap" rel="stylesheet">
```

### AI Response Parsing
If AI returns malformed JSON, add retry logic:
```typescript
let attempts = 0;
while (attempts < 3) {
  try {
    const response = await callOpenRouter(messages);
    return JSON.parse(response);
  } catch {
    attempts++;
  }
}
```

## Next Steps After Implementation

1. Run full E2E test with real CVs
2. Test Turkish and English CVs
3. Verify PDF renders correctly on different viewers
4. Test on Vercel deployment
5. Add loading states and error handling UI

# Research: AI-Powered CV Optimizer & PDF Generator

**Date**: 2025-12-05
**Feature Branch**: `2-cv-optimizer`

## Research Questions

### 1. PDF Generation Library Selection

**Decision**: Use **Puppeteer** with `@sparticuz/chromium-min` for serverless compatibility

**Rationale**:
- Pixel-perfect HTML/CSS rendering - ideal for professional CV layouts
- Native support for skill progress bars via SVG/CSS
- Excellent Turkish character support with UTF-8
- Works seamlessly with Next.js 14 API routes
- Can create beautiful, responsive CV templates using real CSS

**Alternatives Considered**:

| Library | Pros | Cons | Verdict |
|---------|------|------|---------|
| **pdfmake** | Simple setup, good performance, JSON-based | Limited CSS control, progress bars need workarounds | Backup option |
| **@react-pdf/renderer** | React components | Server-side config issues, font problems | Not recommended |
| **jsPDF** | Small bundle | Client-focused, tedious for complex layouts | Not suitable |

**Implementation Notes**:
```bash
# For Vercel/serverless:
npm install @sparticuz/chromium-min puppeteer-core

# For local development:
npm install puppeteer
```

### 2. CV Optimization AI Prompt Strategy

**Decision**: Create structured JSON output prompt for CV optimization

**Rationale**:
- Existing `callOpenRouter` function works well with structured prompts
- JSON output enables easy parsing and section-by-section editing
- Skill level extraction requires explicit instructions in prompt

**Prompt Structure**:
```
Input: Original CV text + Target Role
Output: Structured JSON with:
  - contact: { name, email, phone, location, linkedin }
  - summary: Optimized professional summary
  - experience: [{ title, company, dates, bullets: [...], skills_used: [...] }]
  - education: [{ degree, institution, dates, achievements }]
  - skills: [{ name, level: "Beginner"|"Intermediate"|"Advanced"|"Expert", category }]
  - projects: [{ name, description, technologies, impact }]
  - ats_score: number (optimized)
  - improvements: string[] (list of changes made)
```

### 3. Skill Level Assessment Logic

**Decision**: AI-based contextual analysis with explicit criteria

**Criteria for Skill Levels**:
- **Expert** (90-100): 5+ years, led projects, mentored others, deep specialization
- **Advanced** (70-89): 3-5 years, significant project contributions, complex implementations
- **Intermediate** (40-69): 1-3 years, regular usage, standard implementations
- **Beginner** (0-39): <1 year, basic usage, learning phase

**Implementation**: Include criteria in AI prompt for consistent assessment.

### 4. CV Template Design

**Decision**: Single professional template with ATS-optimized structure

**Template Sections** (in order):
1. Header (Name, Contact Info)
2. Professional Summary (2-3 sentences)
3. Skills (with visual level indicators)
4. Work Experience (reverse chronological)
5. Projects (if applicable)
6. Education
7. Certifications (if applicable)

**Styling Approach**:
- Clean, modern design with good whitespace
- Sans-serif fonts (Inter/Roboto for Latin, Noto Sans for Turkish)
- ATS-friendly: no tables for layout, no complex graphics
- Skill levels shown as progress bars (visual) + text labels (ATS readable)

### 5. Vercel Deployment Considerations

**Decision**: Use `@sparticuz/chromium-min` + external chromium binary

**Rationale**:
- Vercel has 50MB function size limit
- Full Puppeteer is ~170MB
- `@sparticuz/chromium-min` reduces to ~45MB
- Load chromium binary from CDN at runtime

**Alternative**: If Vercel issues persist, fallback to pdfmake

## Technology Stack Summary

| Component | Technology | Purpose |
|-----------|------------|---------|
| PDF Generation | puppeteer-core + @sparticuz/chromium-min | HTML to PDF conversion |
| PDF Template | HTML + Tailwind CSS | CV layout and styling |
| AI Optimization | OpenRouter API (existing) | CV content enhancement |
| Structured Output | JSON schema | Editable CV sections |
| Fonts | Inter + Noto Sans | Latin + Turkish support |

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Vercel bundle size | Medium | High | Use chromium-min, or fallback to pdfmake |
| AI hallucination | Low | Medium | Preserve factual data, only enhance descriptions |
| Turkish rendering | Low | High | Test with Turkish CVs, use proper fonts |
| Slow PDF generation | Medium | Medium | Show loading state, optimize template |

## Next Steps

1. Create data model for optimized CV structure
2. Define API contracts for optimize and generate-pdf endpoints
3. Design HTML template for CV
4. Implement AI optimization prompt

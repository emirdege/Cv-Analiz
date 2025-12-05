# Implementation Plan: AI-Powered CV Optimizer & PDF Generator

**Branch**: `2-cv-optimizer` | **Date**: 2025-12-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/2-cv-optimizer/spec.md`

## Summary

Add AI-powered CV optimization that rewrites and enhances resume content to achieve maximum ATS compatibility, assigns skill proficiency levels based on project/experience analysis, and generates a professionally formatted downloadable PDF.

## Technical Context

**Language/Version**: TypeScript 5.0, Node.js 18+
**Primary Dependencies**: Next.js 14, puppeteer-core, @sparticuz/chromium-min, OpenRouter API (existing)
**Storage**: N/A (stateless processing)
**Testing**: Manual testing, curl for API endpoints
**Target Platform**: Web (Vercel deployment compatible)
**Project Type**: Web application (Next.js App Router)
**Performance Goals**: Optimization < 30s, PDF generation < 10s
**Constraints**: Vercel 50MB function limit (using chromium-min)
**Scale/Scope**: Single user at a time, no persistence needed

## Constitution Check

*No constitution file found - proceeding without gate checks.*

## Project Structure

### Documentation (this feature)

```text
specs/2-cv-optimizer/
├── plan.md              # This file
├── research.md          # PDF library research, AI prompt strategy
├── data-model.md        # OptimizedCV, Skill, Experience entities
├── quickstart.md        # Setup and testing guide
├── contracts/
│   ├── optimize-cv.yaml # POST /api/optimize-cv
│   └── generate-pdf.yaml # POST /api/generate-pdf
└── tasks.md             # Implementation tasks (created by /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── api/
│   │   ├── analyze-resume/    # Existing
│   │   ├── extract-pdf/       # Existing
│   │   ├── optimize-cv/       # NEW: AI optimization
│   │   │   └── route.ts
│   │   └── generate-pdf/      # NEW: PDF generation
│   │       └── route.ts
│   └── page.tsx               # Updated with optimize flow
├── components/
│   ├── PDFUpload.tsx          # Existing
│   ├── OptimizedCVView.tsx    # NEW: Display optimized CV
│   ├── CVSectionEditor.tsx    # NEW: Edit CV sections
│   ├── SkillLevelBar.tsx      # NEW: Visual skill levels
│   └── ScoreComparison.tsx    # NEW: Before/after scores
├── lib/
│   ├── openrouter.ts          # Existing
│   ├── translations.ts        # Updated with new strings
│   ├── cv-optimizer.ts        # NEW: Optimization prompts & logic
│   ├── pdf-generator.ts       # NEW: Puppeteer PDF creation
│   └── cv-template.ts         # NEW: HTML template for PDF
└── types/
    ├── index.ts               # Existing, updated
    └── cv-optimizer.ts        # NEW: Optimization types

next.config.js                 # Updated for puppeteer-core
```

**Structure Decision**: Web application using Next.js App Router. New API routes for optimize-cv and generate-pdf, new components for displaying and editing optimized CV, new lib files for AI optimization and PDF generation.

## Implementation Phases

### Phase 1: Core Types & AI Optimization (P1)

**Goal**: Get AI optimization working with structured output

**Tasks**:
1. Add TypeScript interfaces for OptimizedCV, Skill, Experience, etc.
2. Create optimization system prompt with skill level criteria
3. Implement `/api/optimize-cv` endpoint
4. Parse and validate AI JSON response
5. Add new translations for optimization UI

**Deliverables**:
- `src/types/cv-optimizer.ts` - All interfaces
- `src/lib/cv-optimizer.ts` - Prompts and parsing
- `src/app/api/optimize-cv/route.ts` - API endpoint
- Updated `src/lib/translations.ts`

### Phase 2: PDF Generation (P2)

**Goal**: Generate downloadable PDF from optimized CV

**Tasks**:
1. Install puppeteer-core and @sparticuz/chromium-min
2. Create HTML/CSS template for CV
3. Implement `/api/generate-pdf` endpoint
4. Handle Vercel serverless constraints
5. Test with Turkish and English content

**Deliverables**:
- `src/lib/cv-template.ts` - HTML template
- `src/lib/pdf-generator.ts` - Puppeteer logic
- `src/app/api/generate-pdf/route.ts` - API endpoint
- Updated `next.config.js`

### Phase 3: Frontend Integration (P2)

**Goal**: Connect UI to optimization and PDF flow

**Tasks**:
1. Create OptimizedCVView component
2. Create ScoreComparison component
3. Create SkillLevelBar component
4. Update page.tsx with optimization flow
5. Add "Optimize CV" and "Download PDF" buttons
6. Add loading and error states

**Deliverables**:
- `src/components/OptimizedCVView.tsx`
- `src/components/ScoreComparison.tsx`
- `src/components/SkillLevelBar.tsx`
- Updated `src/app/page.tsx`

### Phase 4: Edit & Polish (P3)

**Goal**: Allow editing and improve UX

**Tasks**:
1. Create CVSectionEditor component
2. Add inline editing for all sections
3. Preserve edits through PDF generation
4. Add improvement summary display
5. Final UI polish and testing

**Deliverables**:
- `src/components/CVSectionEditor.tsx`
- Final UI updates

## Dependencies

```mermaid
graph TD
    A[Phase 1: Types & AI] --> B[Phase 2: PDF Gen]
    A --> C[Phase 3: Frontend]
    B --> C
    C --> D[Phase 4: Edit & Polish]
```

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Puppeteer too large for Vercel | Using @sparticuz/chromium-min, fallback to pdfmake |
| AI returns inconsistent JSON | Retry logic, strict validation, fallback parsing |
| Turkish characters in PDF | UTF-8 encoding, Noto Sans font |
| Slow PDF generation | Loading state, async generation |

## Success Metrics

- [ ] Optimized CV achieves higher ATS score than original
- [ ] Skills have assigned proficiency levels
- [ ] PDF downloads correctly formatted
- [ ] Works with both Turkish and English CVs
- [ ] Full flow completes in under 2 minutes

## Next Steps

Run `/speckit.tasks` to generate detailed implementation tasks.

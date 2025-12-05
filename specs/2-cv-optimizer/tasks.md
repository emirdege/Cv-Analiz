# Tasks: AI-Powered CV Optimizer & PDF Generator

**Input**: Design documents from `/specs/2-cv-optimizer/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Not requested - implementation tasks only.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Project**: Next.js 14 App Router structure
- `src/app/api/` - API routes
- `src/components/` - React components
- `src/lib/` - Utility functions
- `src/types/` - TypeScript interfaces

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install dependencies and create shared types/utilities

- [ ] T001 Install puppeteer dependencies: `npm install puppeteer-core @sparticuz/chromium-min`
- [ ] T002 Install puppeteer for local development: `npm install puppeteer --save-dev`
- [ ] T003 Update next.config.js to add puppeteer-core to serverComponentsExternalPackages
- [ ] T004 [P] Create TypeScript interfaces in src/types/cv-optimizer.ts (OptimizedCV, Skill, Experience, etc. from data-model.md)
- [ ] T005 [P] Add CV optimizer translations to src/lib/translations.ts (TR/EN for optimize button, downloading, etc.)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core AI optimization logic that all subsequent phases depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Create AI optimization system prompt in src/lib/cv-optimizer.ts (skill level criteria, JSON output format)
- [ ] T007 Create CV optimization prompt builder function in src/lib/cv-optimizer.ts (accepts resumeText, targetRole, language)
- [ ] T008 Create response parser/validator in src/lib/cv-optimizer.ts (parse AI JSON, validate structure, handle errors)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - AI CV Content Optimization (Priority: P1) 🎯 MVP

**Goal**: AI analyzes and rewrites CV content to achieve higher ATS score with skill level assessments

**Independent Test**: Upload CV → Click "Optimize" → See optimized text with improved ATS score and skill levels

### Implementation for User Story 1

- [ ] T009 [US1] Create /api/optimize-cv/route.ts API endpoint structure
- [ ] T010 [US1] Implement request validation in /api/optimize-cv/route.ts (check resumeText, language)
- [ ] T011 [US1] Integrate callOpenRouter with optimization prompt in /api/optimize-cv/route.ts
- [ ] T012 [US1] Add JSON response parsing and validation in /api/optimize-cv/route.ts
- [ ] T013 [US1] Add error handling with proper error codes (AI_ERROR, PARSE_ERROR, INVALID_INPUT)
- [ ] T014 [US1] Add retry logic for malformed AI responses (max 2 retries)
- [ ] T015 [P] [US1] Create OptimizedCVView component in src/components/OptimizedCVView.tsx (display structured CV sections)
- [ ] T016 [P] [US1] Create SkillLevelBar component in src/components/SkillLevelBar.tsx (visual progress bar for skill levels)
- [ ] T017 [US1] Update src/app/page.tsx to add "Optimize CV" button after analysis
- [ ] T018 [US1] Add optimization state management in page.tsx (loading, optimizedCV, optimizeError)
- [ ] T019 [US1] Integrate OptimizedCVView component in page.tsx results panel

**Checkpoint**: User Story 1 complete - can upload CV, optimize, and see improved content with skill levels

---

## Phase 4: User Story 2 - Optimized CV PDF Generation (Priority: P2)

**Goal**: Generate and download professionally formatted PDF from optimized CV

**Independent Test**: After optimization → Click "Download PDF" → Receive formatted PDF file

### Implementation for User Story 2

- [ ] T020 [P] [US2] Create HTML/CSS CV template in src/lib/cv-template.ts (professional layout with sections)
- [ ] T021 [P] [US2] Add skill level progress bars to CV template (visual + text labels for ATS)
- [ ] T022 [P] [US2] Add Turkish font support to template (Noto Sans, UTF-8 charset)
- [ ] T023 [US2] Create PDF generator function in src/lib/pdf-generator.ts (puppeteer setup)
- [ ] T024 [US2] Implement local vs serverless chromium detection in pdf-generator.ts
- [ ] T025 [US2] Create /api/generate-pdf/route.ts API endpoint
- [ ] T026 [US2] Implement PDF generation in route.ts (accept OptimizedCV, return PDF buffer)
- [ ] T027 [US2] Add proper response headers (Content-Type, Content-Disposition)
- [ ] T028 [US2] Add "Download PDF" button to OptimizedCVView component
- [ ] T029 [US2] Implement download handler in page.tsx (fetch PDF, trigger download)
- [ ] T030 [US2] Add download loading state and error handling

**Checkpoint**: User Story 2 complete - can download optimized CV as PDF

---

## Phase 5: User Story 3 - Before/After Comparison (Priority: P2)

**Goal**: Display side-by-side comparison of original and optimized ATS scores with improvement summary

**Independent Test**: After optimization → See original score vs optimized score and list of improvements

### Implementation for User Story 3

- [ ] T031 [P] [US3] Create ScoreComparison component in src/components/ScoreComparison.tsx (before/after scores)
- [ ] T032 [P] [US3] Create ImprovementSummary component in src/components/ImprovementSummary.tsx (list of changes made)
- [ ] T033 [US3] Store original ATS score in page.tsx state before optimization
- [ ] T034 [US3] Integrate ScoreComparison into results panel in page.tsx
- [ ] T035 [US3] Integrate ImprovementSummary displaying optimizedCV.improvements array
- [ ] T036 [US3] Add visual styling for score increase (green arrow, percentage change)

**Checkpoint**: User Story 3 complete - can see clear before/after comparison

---

## Phase 6: User Story 4 - Edit Optimized Content (Priority: P3)

**Goal**: Allow users to edit optimized CV content before PDF download

**Independent Test**: After optimization → Edit any section → Download PDF with edits preserved

### Implementation for User Story 4

- [ ] T037 [P] [US4] Create CVSectionEditor component in src/components/CVSectionEditor.tsx (editable section)
- [ ] T038 [US4] Add edit mode toggle to OptimizedCVView component
- [ ] T039 [US4] Implement section editing handlers (experience, skills, summary, etc.)
- [ ] T040 [US4] Add save/cancel buttons for edit mode
- [ ] T041 [US4] Update optimizedCV state when edits are saved
- [ ] T042 [US4] Ensure edited content flows to PDF generation
- [ ] T043 [US4] Add visual feedback for edited sections (highlight or icon)

**Checkpoint**: User Story 4 complete - full edit capability before download

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Error handling, edge cases, and final improvements

- [ ] T044 [P] Handle edge case: CV already has 90+ ATS score (show minimal changes message)
- [ ] T045 [P] Handle edge case: Skills without clear level evidence (default to "Proficient")
- [ ] T046 [P] Handle edge case: PDF generation failure (show error, offer retry)
- [ ] T047 Add loading skeletons for optimization and PDF generation
- [ ] T048 Test with Turkish CV content (verify characters render correctly)
- [ ] T049 Test with English CV content
- [ ] T050 Final UI polish: consistent spacing, colors, responsive layout
- [ ] T051 Run quickstart.md validation (manual test of full flow)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup (T001-T005) - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational (T006-T008)
- **User Story 2 (Phase 4)**: Depends on User Story 1 (needs OptimizedCV data)
- **User Story 3 (Phase 5)**: Can start after Foundational, integrates with US1
- **User Story 4 (Phase 6)**: Depends on US1 and US2 (edit before download)
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

```
         ┌─────────────────────┐
         │  Setup (Phase 1)    │
         └──────────┬──────────┘
                    ▼
         ┌─────────────────────┐
         │ Foundational (P2)   │
         └──────────┬──────────┘
                    ▼
         ┌─────────────────────┐
         │  US1: AI Optimize   │ 🎯 MVP
         └──────────┬──────────┘
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
    ┌───────┐   ┌───────┐   ┌───────┐
    │ US2:  │   │ US3:  │   │ US4:  │
    │ PDF   │   │Compare│   │ Edit  │
    └───────┘   └───────┘   └───────┘
```

### Within Each User Story

- API/Backend tasks before Frontend tasks
- Core implementation before integration
- Services before UI components

### Parallel Opportunities

**Phase 1 (Setup)**:
- T004, T005 can run in parallel (different files)

**Phase 3 (US1)**:
- T015, T016 can run in parallel (different components)

**Phase 4 (US2)**:
- T020, T021, T022 can run in parallel (template parts)

**Phase 5 (US3)**:
- T031, T032 can run in parallel (different components)

---

## Parallel Example: Phase 4 (US2 - PDF Generation)

```bash
# Launch template tasks in parallel:
Task: "Create HTML/CSS CV template in src/lib/cv-template.ts"
Task: "Add skill level progress bars to CV template"
Task: "Add Turkish font support to template"

# Then sequentially:
Task: "Create PDF generator function in src/lib/pdf-generator.ts"
Task: "Create /api/generate-pdf/route.ts API endpoint"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational (T006-T008)
3. Complete Phase 3: User Story 1 (T009-T019)
4. **STOP and VALIDATE**: Test AI optimization independently
5. Deploy/demo if ready - users can optimize and see results

### Incremental Delivery

1. Setup + Foundational → Ready for features
2. Add User Story 1 → **MVP: Can optimize CVs** ✅
3. Add User Story 2 → Can download as PDF ✅
4. Add User Story 3 → Can see comparison ✅
5. Add User Story 4 → Can edit before download ✅
6. Polish → Production ready ✅

### Suggested Stop Points

- **After T019**: MVP deployed - AI optimization works
- **After T030**: PDF download works - full value delivered
- **After T051**: Production ready

---

## Summary

| Phase | Tasks | Description |
|-------|-------|-------------|
| Phase 1 | T001-T005 (5) | Setup & dependencies |
| Phase 2 | T006-T008 (3) | Foundational AI logic |
| Phase 3 | T009-T019 (11) | US1: AI Optimization 🎯 MVP |
| Phase 4 | T020-T030 (11) | US2: PDF Generation |
| Phase 5 | T031-T036 (6) | US3: Comparison |
| Phase 6 | T037-T043 (7) | US4: Edit Content |
| Phase 7 | T044-T051 (8) | Polish |
| **Total** | **51 tasks** | |

**MVP Scope**: T001-T019 (19 tasks) - AI optimization with visual results
**Full Feature**: T001-T051 (51 tasks) - Complete optimization, PDF, comparison, editing

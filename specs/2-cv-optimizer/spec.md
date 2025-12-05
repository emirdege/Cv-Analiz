# Feature Specification: AI-Powered CV Optimizer & PDF Generator

**Feature Branch**: `2-cv-optimizer`
**Created**: 2025-12-05
**Status**: Draft
**Input**: User description: "CV'yi ATS oranı 100 olacak şekilde tamamen düzenleyerek PDF halinde geri vermek. Projeleri, işleri analiz ederek seviye yazması gereken yerlere seviye yazsın. CV'deki bilgileri en iyi haline getirerek yeniden oluşturması."

## Overview

This feature enhances the existing CV Analyzer by adding the capability to not only analyze a CV but also automatically optimize and rewrite it to achieve maximum ATS (Applicant Tracking System) compatibility. The system will analyze projects, work experience, and skills to assign appropriate proficiency levels, then generate a professionally formatted, downloadable PDF with the optimized content.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - AI CV Content Optimization (Priority: P1)

As a job seeker, I want the system to automatically rewrite and optimize my CV content so that it achieves a higher ATS score and presents my experience more professionally.

**Why this priority**: This is the core value proposition. Without AI optimization, the feature cannot deliver improved CVs. This must work before PDF generation makes sense.

**Independent Test**: Can be fully tested by uploading a CV, triggering optimization, and viewing the improved text content with ATS score comparison (before/after).

**Acceptance Scenarios**:

1. **Given** a user has uploaded/entered their CV text and selected a target role, **When** they click "Optimize CV", **Then** the system generates an improved version of their CV content with enhanced language, keywords, and structure.

2. **Given** an original CV with missing skill levels, **When** optimization runs, **Then** the system analyzes projects and experience to assign appropriate skill proficiency levels (Beginner, Intermediate, Advanced, Expert).

3. **Given** project descriptions that lack impact metrics, **When** optimization runs, **Then** the system rewrites them to include action verbs, quantifiable achievements, and role-relevant keywords.

4. **Given** a CV with weak or generic language, **When** optimization runs, **Then** the system transforms it into professional, industry-standard terminology.

---

### User Story 2 - Optimized CV PDF Generation (Priority: P2)

As a job seeker, I want to download my optimized CV as a professionally formatted PDF so that I can use it directly for job applications.

**Why this priority**: PDF generation is the delivery mechanism. It depends on US1 (optimization) being complete but is essential for users to actually use their improved CV.

**Independent Test**: Can be tested by providing pre-optimized content and generating a PDF with proper formatting, sections, and styling.

**Acceptance Scenarios**:

1. **Given** the system has generated optimized CV content, **When** the user clicks "Download PDF", **Then** a professionally formatted PDF file is generated and downloaded to their device.

2. **Given** optimized CV content with multiple sections (experience, education, skills), **When** PDF is generated, **Then** each section is clearly delineated with appropriate headings and consistent formatting.

3. **Given** skills with assigned proficiency levels, **When** PDF is generated, **Then** skill levels are visually represented (e.g., progress bars, labels, or ratings).

---

### User Story 3 - Before/After Comparison (Priority: P2)

As a job seeker, I want to see a comparison between my original CV and the optimized version so that I can understand what improvements were made.

**Why this priority**: Transparency builds trust. Users need to see and verify the changes before downloading.

**Independent Test**: Can be tested by displaying original and optimized content side-by-side with highlighted differences.

**Acceptance Scenarios**:

1. **Given** both original and optimized CV content exists, **When** the user views results, **Then** they see the original ATS score and the new optimized ATS score side by side.

2. **Given** optimized content is displayed, **When** the user reviews it, **Then** key improvements are highlighted or summarized (e.g., "Added 5 industry keywords", "Improved 3 project descriptions").

---

### User Story 4 - Edit Optimized Content (Priority: P3)

As a job seeker, I want to edit the optimized CV content before downloading so that I can make personal adjustments or corrections.

**Why this priority**: Users may want to tweak AI suggestions. This is a nice-to-have that improves user control but isn't essential for MVP.

**Independent Test**: Can be tested by editing text in the optimized content area and verifying changes persist to PDF generation.

**Acceptance Scenarios**:

1. **Given** optimized CV content is displayed, **When** the user edits any section, **Then** the changes are preserved and reflected in the final PDF.

2. **Given** a user makes edits to optimized content, **When** they request PDF generation, **Then** the PDF contains the user's edited version, not the original AI optimization.

---

### Edge Cases

- What happens when the original CV is already highly optimized (90+ ATS score)?
  - System should still provide the PDF generation option with minimal changes noted.

- What happens when the CV contains non-standard sections or formats?
  - System should preserve essential content while restructuring into standard CV format.

- What happens when skill levels cannot be determined from context?
  - System should mark skills without clear evidence as "Proficient" (neutral level) and note this in the output.

- What happens when the CV is in a different language than the target role?
  - System should optimize in the same language as the input CV.

- What happens when PDF generation fails?
  - System should display an error message and offer to retry or download as plain text.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST analyze CV content and generate an optimized version targeting 90-100 ATS compatibility score.
- **FR-002**: System MUST identify skills mentioned in projects and work experience and assign proficiency levels (Beginner, Intermediate, Advanced, Expert) based on context.
- **FR-003**: System MUST rewrite project descriptions to include action verbs, quantifiable metrics where possible, and role-relevant keywords.
- **FR-004**: System MUST transform generic language into professional, industry-standard terminology.
- **FR-005**: System MUST generate a downloadable PDF from the optimized CV content.
- **FR-006**: System MUST display both original and optimized ATS scores for comparison.
- **FR-007**: System MUST preserve all factual information from the original CV (names, dates, companies, titles).
- **FR-008**: System MUST structure the PDF with standard CV sections (Contact, Summary, Experience, Education, Skills, Projects).
- **FR-009**: System MUST visually represent skill proficiency levels in the generated PDF.
- **FR-010**: Users MUST be able to edit the optimized content before PDF generation.
- **FR-011**: System MUST support both Turkish and English CV optimization based on the selected language.

### Key Entities

- **Original CV**: The raw text extracted from user's uploaded PDF or entered text. Contains unoptimized content.
- **Optimized CV**: AI-enhanced version with improved language, keywords, skill levels, and structure.
- **Skill Assessment**: Mapping of skills to proficiency levels based on project/experience analysis.
- **CV Section**: Logical grouping of CV content (Summary, Experience, Education, Skills, Projects, Contact).
- **Generated PDF**: Final formatted document ready for download.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Optimized CVs achieve an ATS score of 85 or higher in 90% of cases (up from the original score).
- **SC-002**: Users can complete the full flow (upload -> optimize -> download PDF) in under 2 minutes.
- **SC-003**: Generated PDFs are properly formatted with no text overflow, missing sections, or formatting errors in 95% of cases.
- **SC-004**: 80% of users download the optimized PDF after viewing the comparison.
- **SC-005**: Skill proficiency levels are assigned to at least 80% of identifiable skills in the CV.
- **SC-006**: Users can clearly see the difference between original and optimized versions through visual comparison.

## Assumptions

- Users have already uploaded or entered their CV content using the existing PDF upload feature.
- The AI model has sufficient capability to understand CV content and generate professional improvements.
- Standard CV formatting is acceptable for all users (no custom template requirements for MVP).
- Skill level assessment is based on years of experience mentioned and project complexity described.
- PDF generation will use a single professional template design.

## Out of Scope (MVP)

- Custom PDF template selection
- Multiple PDF export formats (Word, plain text)
- LinkedIn profile import
- Cover letter generation
- ATS simulation against specific company systems
- Photo/avatar inclusion in PDF

# Data Model: AI-Powered CV Optimizer & PDF Generator

**Feature Branch**: `2-cv-optimizer`
**Date**: 2025-12-05

## Entity Relationship Overview

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Original CV   │────▶│  Optimized CV    │────▶│  Generated PDF  │
│    (Input)      │     │   (AI Output)    │     │    (Output)     │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                               │
                               ▼
                    ┌──────────────────┐
                    │ CV Sections      │
                    │ - Contact        │
                    │ - Summary        │
                    │ - Experience     │
                    │ - Education      │
                    │ - Skills         │
                    │ - Projects       │
                    └──────────────────┘
```

## Core Entities

### 1. OptimizedCV

The main output from AI optimization. Contains all structured CV data.

```typescript
interface OptimizedCV {
  // Metadata
  originalAtsScore: number;      // 0-100, score before optimization
  optimizedAtsScore: number;     // 0-100, score after optimization
  language: 'tr' | 'en';         // CV language
  targetRole: string | null;     // Target position if specified

  // Sections
  contact: ContactInfo;
  summary: string;               // 2-3 sentence professional summary
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];

  // Optimization metadata
  improvements: string[];        // List of changes made
  generatedAt: string;           // ISO timestamp
}
```

### 2. ContactInfo

Personal and contact information extracted/preserved from original CV.

```typescript
interface ContactInfo {
  fullName: string;              // Required
  email: string | null;
  phone: string | null;
  location: string | null;       // City, Country
  linkedin: string | null;       // LinkedIn URL
  github: string | null;         // GitHub URL (for tech roles)
  website: string | null;        // Portfolio/personal site
}
```

### 3. Experience

Work experience entries with enhanced descriptions.

```typescript
interface Experience {
  id: string;                    // Unique identifier for editing
  title: string;                 // Job title
  company: string;               // Company name
  location: string | null;       // City, Country
  startDate: string;             // "Jan 2020" or "2020"
  endDate: string | null;        // null = "Present"
  isCurrentRole: boolean;
  bullets: string[];             // Achievement-focused bullet points
  skillsUsed: string[];          // Skills demonstrated in this role
}
```

**Validation Rules**:
- `title` and `company` are required
- `bullets` should use action verbs and include metrics where possible
- `startDate` must be before `endDate` if both present

### 4. Education

Educational background entries.

```typescript
interface Education {
  id: string;
  degree: string;                // "B.Sc. Computer Science"
  institution: string;           // University/School name
  location: string | null;
  startDate: string | null;
  endDate: string | null;        // Graduation date
  gpa: string | null;            // If notable (3.5+)
  achievements: string[];        // Honors, relevant coursework
}
```

### 5. Skill

Skills with AI-assessed proficiency levels.

```typescript
interface Skill {
  id: string;
  name: string;                  // "React", "Python", "Project Management"
  level: SkillLevel;
  levelScore: number;            // 0-100 for progress bar
  category: SkillCategory;
}

type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

type SkillCategory =
  | 'Programming Languages'
  | 'Frameworks & Libraries'
  | 'Databases'
  | 'Cloud & DevOps'
  | 'Tools & Platforms'
  | 'Soft Skills'
  | 'Languages'
  | 'Other';
```

**Level Score Mapping**:
| Level | Score Range | Visual (Progress Bar) |
|-------|-------------|----------------------|
| Beginner | 0-39 | 25% |
| Intermediate | 40-69 | 50% |
| Advanced | 70-89 | 75% |
| Expert | 90-100 | 100% |

### 6. Project

Project entries with impact descriptions.

```typescript
interface Project {
  id: string;
  name: string;
  description: string;           // 1-2 sentences, impact-focused
  technologies: string[];        // Tech stack used
  url: string | null;            // Live demo or repo
  highlights: string[];          // Key achievements/metrics
}
```

### 7. Certification

Professional certifications.

```typescript
interface Certification {
  id: string;
  name: string;                  // "AWS Solutions Architect"
  issuer: string;                // "Amazon Web Services"
  date: string | null;           // Issue date
  expiryDate: string | null;     // If applicable
  credentialId: string | null;   // Verification ID
}
```

## API Request/Response Models

### OptimizeCVRequest

```typescript
interface OptimizeCVRequest {
  resumeText: string;            // Original CV text
  targetRole?: string;           // Optional target position
  language: 'tr' | 'en';
}
```

### OptimizeCVResponse

```typescript
interface OptimizeCVResponse {
  success: true;
  data: OptimizedCV;
}

interface OptimizeCVError {
  success: false;
  error: string;
  code: 'INVALID_INPUT' | 'AI_ERROR' | 'PARSE_ERROR';
}
```

### GeneratePDFRequest

```typescript
interface GeneratePDFRequest {
  cv: OptimizedCV;               // Full optimized CV data
  template?: 'professional';     // Template name (future expansion)
}
```

### GeneratePDFResponse

```typescript
// Returns binary PDF data with headers:
// Content-Type: application/pdf
// Content-Disposition: attachment; filename="optimized-cv.pdf"
```

## State Transitions

```
┌─────────┐     ┌───────────┐     ┌───────────┐     ┌──────────┐
│  idle   │────▶│ analyzing │────▶│ optimized │────▶│ download │
└─────────┘     └───────────┘     └───────────┘     └──────────┘
     │                                  │                  │
     │                                  ▼                  │
     │                          ┌───────────┐              │
     │                          │  editing  │──────────────┘
     │                          └───────────┘
     │                                  │
     └──────────────────────────────────┘
                    (reset)
```

**States**:
- `idle`: Initial state, waiting for CV input
- `analyzing`: AI processing CV content
- `optimized`: Optimization complete, showing results
- `editing`: User is modifying optimized content
- `download`: Generating/downloading PDF

## Validation Rules Summary

| Field | Rule |
|-------|------|
| `OptimizedCV.optimizedAtsScore` | Must be >= `originalAtsScore` or within 5 points |
| `Experience.bullets` | Each bullet should start with action verb |
| `Skill.levelScore` | Must match `level` category range |
| `ContactInfo.email` | Valid email format if present |
| `ContactInfo.linkedin` | Valid LinkedIn URL format if present |
| `Experience` array | Sorted by date, most recent first |
| `Education` array | Sorted by date, most recent first |

import { NextRequest, NextResponse } from 'next/server';
import { callOpenRouter } from '@/lib/openrouter';
import {
  OPTIMIZATION_SYSTEM_PROMPTS,
  buildOptimizationPrompt,
  parseOptimizationResponse,
} from '@/lib/cv-optimizer';
import {
  OptimizeCVRequest,
  OptimizeCVResponse,
  OptimizeCVError,
} from '@/types/cv-optimizer';
import { ChatMessage } from '@/types';

const MAX_RETRIES = 2;

export async function POST(request: NextRequest) {
  try {
    const body: OptimizeCVRequest = await request.json();

    // T010: Request validation
    if (!body.resumeText || body.resumeText.trim().length < 50) {
      return NextResponse.json<OptimizeCVError>(
        {
          success: false,
          error: body.language === 'tr'
            ? 'CV metni en az 50 karakter olmalıdır'
            : 'Resume text must be at least 50 characters',
          code: 'INVALID_INPUT',
        },
        { status: 400 }
      );
    }

    const language = body.language || 'tr';

    // T011: Build messages for OpenRouter
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: OPTIMIZATION_SYSTEM_PROMPTS[language],
      },
      {
        role: 'user',
        content: buildOptimizationPrompt(
          body.resumeText,
          body.targetRole || null,
          language
        ),
      },
    ];

    // T012-T014: Call AI with retry logic
    let lastError: Error | null = null;
    let attempts = 0;

    while (attempts <= MAX_RETRIES) {
      try {
        const response = await callOpenRouter(messages);

        // T012: Parse and validate response
        const optimizedCV = parseOptimizationResponse(response, language);

        // Add target role if specified
        if (body.targetRole) {
          optimizedCV.targetRole = body.targetRole;
        }

        return NextResponse.json<OptimizeCVResponse>({
          success: true,
          data: optimizedCV,
        });
      } catch (parseError) {
        lastError = parseError instanceof Error ? parseError : new Error('Parse error');
        attempts++;

        // T014: Log retry attempt
        console.error(`Optimization attempt ${attempts} failed:`, lastError.message);

        // If we have retries left, add a hint to the prompt
        if (attempts <= MAX_RETRIES) {
          messages[1] = {
            role: 'user',
            content: buildOptimizationPrompt(
              body.resumeText,
              body.targetRole || null,
              language
            ) + (language === 'tr'
              ? '\n\nÖNEMLİ: Yanıtın SADECE geçerli JSON formatında olmalı, başka metin OLMAMALI.'
              : '\n\nIMPORTANT: Response MUST be ONLY valid JSON format, no other text.'),
          };
        }
      }
    }

    // T013: All retries failed
    console.error('All optimization attempts failed:', lastError?.message);
    return NextResponse.json<OptimizeCVError>(
      {
        success: false,
        error: language === 'tr'
          ? 'CV optimize edilemedi. Lütfen tekrar deneyin.'
          : 'Failed to optimize CV. Please try again.',
        code: 'PARSE_ERROR',
      },
      { status: 500 }
    );
  } catch (error) {
    console.error('Error in optimize-cv API:', error);

    // T013: Handle AI errors
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const isAIError = errorMessage.includes('OpenRouter') || errorMessage.includes('API');

    return NextResponse.json<OptimizeCVError>(
      {
        success: false,
        error: errorMessage,
        code: isAIError ? 'AI_ERROR' : 'PARSE_ERROR',
      },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
export const maxDuration = 60; // Allow up to 60 seconds for AI processing

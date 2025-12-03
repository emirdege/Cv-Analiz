import { NextRequest, NextResponse } from 'next/server';
import { callOpenRouter } from '@/lib/openrouter';
import { AnalyzeResumeRequest, AnalyzeResumeResponse, ChatMessage } from '@/types';
import { translations } from '@/lib/translations';

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeResumeRequest = await request.json();

    if (!body.resumeText || body.resumeText.trim().length === 0) {
      return NextResponse.json(
        { error: 'Resume text is required' },
        { status: 400 }
      );
    }

    const lang = body.language || 'tr';
    const t = translations[lang];

    const userPrompt = body.targetRole
      ? lang === 'tr'
        ? `Bu CV'yi ${body.targetRole} pozisyonu için analiz et:\n\n${body.resumeText}`
        : `Analyze this resume for a ${body.targetRole} position:\n\n${body.resumeText}`
      : lang === 'tr'
        ? `Bu CV'yi analiz et:\n\n${body.resumeText}`
        : `Analyze this resume:\n\n${body.resumeText}`;

    const messages: ChatMessage[] = [
      { role: 'system', content: t.systemPrompt },
      { role: 'user', content: userPrompt },
    ];

    const response = await callOpenRouter(messages);

    // Parse the JSON response
    let parsedResponse: AnalyzeResumeResponse;
    try {
      // Try to extract JSON from the response (in case there's extra text)
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      parsedResponse = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error('Failed to parse AI response:', response);
      return NextResponse.json(
        { error: 'Failed to parse AI response. Please try again.' },
        { status: 500 }
      );
    }

    // Validate the response structure
    if (
      typeof parsedResponse.ats_score !== 'number' ||
      !Array.isArray(parsedResponse.strengths) ||
      !Array.isArray(parsedResponse.gaps) ||
      !Array.isArray(parsedResponse.suggested_bullets)
    ) {
      return NextResponse.json(
        { error: 'Invalid response format from AI. Please try again.' },
        { status: 500 }
      );
    }

    // Ensure ats_score is within bounds
    parsedResponse.ats_score = Math.max(0, Math.min(100, parsedResponse.ats_score));

    return NextResponse.json(parsedResponse);
  } catch (error) {
    console.error('Error in analyze-resume API:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}

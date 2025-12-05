import { NextRequest, NextResponse } from 'next/server';
import { generatePDF } from '@/lib/pdf-generator';
import { validateOptimizedCV } from '@/lib/cv-optimizer';
import { GeneratePDFRequest, GeneratePDFError } from '@/types/cv-optimizer';

export async function POST(request: NextRequest) {
  try {
    const body: GeneratePDFRequest = await request.json();

    // Validate CV structure
    if (!body.cv || !validateOptimizedCV(body.cv)) {
      return NextResponse.json<GeneratePDFError>(
        {
          success: false,
          error: 'Invalid CV data',
          code: 'INVALID_INPUT',
        },
        { status: 400 }
      );
    }

    // Generate PDF
    const result = await generatePDF(body.cv);

    if (!result.success) {
      return NextResponse.json<GeneratePDFError>(
        {
          success: false,
          error: result.error,
          code: 'GENERATION_ERROR',
        },
        { status: 500 }
      );
    }

    // Return PDF as binary response
    return new NextResponse(new Uint8Array(result.pdf), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${result.filename}"`,
        'Content-Length': result.pdf.length.toString(),
      },
    });
  } catch (error) {
    console.error('Error in generate-pdf API:', error);

    return NextResponse.json<GeneratePDFError>(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        code: 'GENERATION_ERROR',
      },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';
export const maxDuration = 30; // Allow up to 30 seconds for PDF generation

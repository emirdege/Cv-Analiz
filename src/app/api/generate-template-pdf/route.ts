import { NextRequest, NextResponse } from 'next/server';
import { generateTemplatePDF } from '@/lib/template-pdf-generator';
import { EditableCV } from '@/types/cv-editor';

interface GenerateTemplatePDFRequest {
  editableCV: EditableCV;
}

interface PDFError {
  success: false;
  error: string;
  code: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateTemplatePDFRequest = await request.json();

    // Validate request
    if (!body.editableCV || !body.editableCV.baseCV || !body.editableCV.selectedTemplateId) {
      return NextResponse.json<PDFError>(
        {
          success: false,
          error: 'Invalid CV data or missing template selection',
          code: 'INVALID_INPUT',
        },
        { status: 400 }
      );
    }

    // Generate PDF with selected template
    const result = await generateTemplatePDF(body.editableCV);

    if (!result.success) {
      return NextResponse.json<PDFError>(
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
    console.error('Error in generate-template-pdf API:', error);

    return NextResponse.json<PDFError>(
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
export const maxDuration = 30;

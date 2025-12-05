import { NextRequest, NextResponse } from 'next/server';
import { ExtractPDFResponse, ExtractPDFError } from '@/types';
import pdfParse from 'pdf-parse';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    // Check if file exists
    if (!file) {
      return NextResponse.json<ExtractPDFError>(
        {
          success: false,
          error: 'PDF dosyası gereklidir',
          code: 'INVALID_FILE_TYPE',
        },
        { status: 400 }
      );
    }

    // Check file type
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      return NextResponse.json<ExtractPDFError>(
        {
          success: false,
          error: 'Sadece PDF dosyaları kabul edilmektedir',
          code: 'INVALID_FILE_TYPE',
        },
        { status: 400 }
      );
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json<ExtractPDFError>(
        {
          success: false,
          error: 'Dosya boyutu 10MB\'dan küçük olmalıdır',
          code: 'FILE_TOO_LARGE',
        },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Parse PDF
    let pdfData;
    try {
      pdfData = await pdfParse(buffer);
    } catch (parseError: unknown) {
      // Check for encrypted PDF
      const errorMessage = parseError instanceof Error ? parseError.message : '';
      if (errorMessage.toLowerCase().includes('encrypt') || errorMessage.toLowerCase().includes('password')) {
        return NextResponse.json<ExtractPDFError>(
          {
            success: false,
            error: 'Şifreli PDF dosyaları desteklenmemektedir',
            code: 'ENCRYPTED_PDF',
          },
          { status: 422 }
        );
      }

      return NextResponse.json<ExtractPDFError>(
        {
          success: false,
          error: 'PDF dosyası bozuk veya okunamıyor',
          code: 'CORRUPTED_FILE',
        },
        { status: 422 }
      );
    }

    // Check if text was extracted
    const extractedText = pdfData.text?.trim();
    if (!extractedText || extractedText.length < 10) {
      return NextResponse.json<ExtractPDFError>(
        {
          success: false,
          error: 'PDF\'de çıkarılabilir metin bulunamadı. Lütfen metin tabanlı bir PDF yükleyin.',
          code: 'NO_TEXT_CONTENT',
        },
        { status: 422 }
      );
    }

    // Return success response
    const response: ExtractPDFResponse = {
      success: true,
      text: extractedText,
      pages: pdfData.numpages || 1,
      info: {
        title: pdfData.info?.Title || undefined,
        author: pdfData.info?.Author || undefined,
        subject: pdfData.info?.Subject || undefined,
        creator: pdfData.info?.Creator || undefined,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error in extract-pdf API:', error);
    return NextResponse.json<ExtractPDFError>(
      {
        success: false,
        error: 'PDF işlenirken beklenmeyen bir hata oluştu',
        code: 'PROCESSING_ERROR',
      },
      { status: 500 }
    );
  }
}

// Route segment config for Next.js App Router
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

import puppeteer from 'puppeteer';
import { OptimizedCV } from '@/types/cv-optimizer';
import { generateCVHTML } from './cv-template';

export interface PDFGenerationResult {
  success: true;
  pdf: Buffer;
  filename: string;
}

export interface PDFGenerationError {
  success: false;
  error: string;
}

export type PDFResult = PDFGenerationResult | PDFGenerationError;

export async function generatePDF(cv: OptimizedCV): Promise<PDFResult> {
  let browser = null;

  try {
    // Generate HTML from CV
    const html = generateCVHTML(cv);

    // Launch puppeteer
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    });

    const page = await browser.newPage();

    // Set content
    await page.setContent(html, {
      waitUntil: 'networkidle0',
    });

    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '10mm',
        right: '10mm',
        bottom: '10mm',
        left: '10mm',
      },
      preferCSSPageSize: true,
    });

    await browser.close();

    // Generate filename
    const sanitizedName = cv.contact.fullName
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .replace(/\s+/g, '_');
    const filename = `${sanitizedName}_CV_Optimized.pdf`;

    return {
      success: true,
      pdf: Buffer.from(pdfBuffer),
      filename,
    };
  } catch (error) {
    if (browser) {
      await browser.close();
    }

    console.error('PDF generation error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to generate PDF',
    };
  }
}

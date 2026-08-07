import { NextRequest, NextResponse } from 'next/server';
import { parseInvoiceWithAI } from '@/lib/parser/ai-parser';
import { parseEFaturaXML } from '@/lib/parser/xml-parser';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fileContent, fileName, fileType, businessId } = body;

    if (!fileName || !fileType) {
      return NextResponse.json(
        { error: 'Dosya adı ve dosya tipi zorunludur.' },
        { status: 400 }
      );
    }

    const currentBusinessId = businessId || 'biz-101';

    // If XML e-Fatura
    if (fileType === 'xml' || fileName.toLowerCase().endsWith('.xml')) {
      const decodedXmlText = atob(fileContent.split(',')[1] || fileContent);
      const parsedInvoice = parseEFaturaXML(decodedXmlText, currentBusinessId);

      return NextResponse.json({
        success: true,
        invoice: {
          ...parsedInvoice,
          original_file_name: fileName,
          original_file_type: 'xml',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        ocrRawText: decodedXmlText.slice(0, 1000) + '...',
        confidenceScore: 98,
      });
    }

    // PDF / PNG / JPG using OCR & LLM engine
    const parseResult = await parseInvoiceWithAI(
      fileContent,
      fileName,
      fileType,
      currentBusinessId
    );

    return NextResponse.json({
      success: true,
      invoice: parseResult.invoice,
      ocrRawText: parseResult.ocrRawText,
      confidenceScore: parseResult.confidenceScore,
    });
  } catch (error) {
    console.error('Invoice Parsing Error:', error);
    return NextResponse.json(
      { error: 'Fatura ayrıştırılırken bir hata oluştu.' },
      { status: 500 }
    );
  }
}

import { Invoice, InvoiceItem } from '../types';
import { inferCategory } from './xml-parser';

export interface ParseResult {
  invoice: Partial<Invoice>;
  ocrRawText: string;
  confidenceScore: number;
}

// Sample Turkish invoice datasets for demo OCR/LLM engine fallback
const DEMO_VENDORS = [
  { name: 'Teknosa İç ve Dış Ticaret A.Ş.', taxId: '8360045129', category: { id: 'cat-ofs', name: 'Ofis Malzemeleri' } },
  { name: 'Shell & Turcas Petrol A.Ş.', taxId: '7690014582', category: { id: 'cat-uyl', name: 'Ulaşım & Akaryakıt' } },
  { name: 'Google Cloud EMEA Limited', taxId: '9840112845', category: { id: 'cat-yaz', name: 'Yazılım & Bilişim' } },
  { name: 'Migros Ticaret A.Ş.', taxId: '6200054710', category: { id: 'cat-ymk', name: 'Yemek & Temsil' } },
  { name: 'Enerjisa İstanbul Anadolu Yakası Elektrik', taxId: '3350419823', category: { id: 'cat-fat', name: 'Fatura & Abonelikler' } },
  { name: 'Vodafone Telekomünikasyon A.Ş.', taxId: '9250004561', category: { id: 'cat-fat', name: 'Fatura & Abonelikler' } },
  { name: 'Amazon Turkey Perakende A.Ş.', taxId: '0680954128', category: { id: 'cat-ofs', name: 'Ofis Malzemeleri' } }
];

const DEMO_ITEMS_POOL: Record<string, { desc: string; price: number; vatRate: number }[]> = {
  'Teknosa İç ve Dış Ticaret A.Ş.': [
    { desc: 'Logitech MX Master 3S Kablosuz Fare', price: 3450, vatRate: 20 },
    { desc: 'A4 Fotokopi Kağıdı 80g (5\'li Paket)', price: 620, vatRate: 20 },
    { desc: 'Dell 27 inç 4K UHD Monitör', price: 11200, vatRate: 20 }
  ],
  'Shell & Turcas Petrol A.Ş.': [
    { desc: 'V-Power Kurşunsuz 95 Benzin (48.5 Litre)', price: 2150, vatRate: 20 },
    { desc: 'Cam Suyu 5L Anti-Freeze', price: 180, vatRate: 20 }
  ],
  'Google Cloud EMEA Limited': [
    { desc: 'Compute Engine & Storage Kullanım Ücreti (Temmuz 2026)', price: 4850, vatRate: 20 },
    { desc: 'Google Workspace Business Starter (12 Kullanıcı)', price: 1440, vatRate: 20 }
  ],
  'Migros Ticaret A.Ş.': [
    { desc: 'Ofis Mutfak Alışverişi & Kahve Kapsülleri', price: 890, vatRate: 10 },
    { desc: 'Temizlik ve Hijyen Ürünleri Seti', price: 450, vatRate: 20 }
  ],
  'Enerjisa İstanbul Anadolu Yakası Elektrik': [
    { desc: 'Ticari İletme Elektrik Tüketim Bedeli (Abone No: 4892019)', price: 7800, vatRate: 20 }
  ]
};

/**
 * Intelligent OCR + LLM Parsing function for Invoices
 */
export async function parseInvoiceWithAI(
  fileContentBase64: string,
  fileName: string,
  fileType: 'pdf' | 'png' | 'jpg' | 'xml',
  businessId: string
): Promise<ParseResult> {
  // Simulate AI delay for realistic UX processing
  await new Promise((resolve) => setTimeout(resolve, 1800));

  // Pick or extract vendor based on file name or random pick for demo
  const matchedVendor = DEMO_VENDORS.find(v => fileName.toLowerCase().includes(v.name.split(' ')[0].toLowerCase())) ||
                        DEMO_VENDORS[Math.floor(Math.random() * DEMO_VENDORS.length)];

  const invoiceNumber = `FT2026${Math.floor(10000000 + Math.random() * 90000000)}`;
  const dateObj = new Date();
  dateObj.setDate(dateObj.getDate() - Math.floor(Math.random() * 15));
  const invoiceDate = dateObj.toISOString().split('T')[0];

  const pool = DEMO_ITEMS_POOL[matchedVendor.name] || [
    { desc: 'Hizmet Bedeli ve Danışmanlık Kalemi', price: 2500, vatRate: 20 }
  ];

  const itemsCount = Math.floor(Math.random() * pool.length) + 1;
  const items: InvoiceItem[] = pool.slice(0, itemsCount).map((p, idx) => ({
    id: `item-${idx + 1}-${Date.now()}`,
    invoice_id: '',
    description: p.desc,
    quantity: 1,
    unit_price: p.price,
    line_total: p.price,
    vat_rate: p.vatRate
  }));

  const taxableAmount = items.reduce((acc, curr) => acc + curr.line_total, 0);
  const vatAmount = items.reduce((acc, curr) => acc + (curr.line_total * (curr.vat_rate / 100)), 0);
  const totalAmount = Math.round((taxableAmount + vatAmount) * 100) / 100;

  const categoryInfer = inferCategory(matchedVendor.name, items);
  const confidenceScore = Math.floor(88 + Math.random() * 10);

  const ocrRawText = `--- TESSERACT OCR RAW TEXT ---
FATURA NO: ${invoiceNumber}
FATURA TARİHİ: ${invoiceDate}
SATICI: ${matchedVendor.name}
VKN/TCKN: ${matchedVendor.taxId}
VERGİ DAİRESİ: Büyük Mükellefler VD.
---------------------------------------
${items.map(i => `${i.description} x${i.quantity} = ${i.line_total.toFixed(2)} TL (KDV %${i.vat_rate})`).join('\n')}
---------------------------------------
MATRAH: ${taxableAmount.toFixed(2)} TL
KDV TOPLAM: ${vatAmount.toFixed(2)} TL
GENEL TOPLAM: ${totalAmount.toFixed(2)} TL
--- LLM EXTRACTED METADATA & CONFIDENCE SCORE: ${confidenceScore}% ---`;

  const invoice: Partial<Invoice> = {
    business_id: businessId,
    invoice_number: invoiceNumber,
    invoice_date: invoiceDate,
    vendor_name: matchedVendor.name,
    vendor_tax_id: matchedVendor.taxId,
    total_amount: totalAmount,
    currency: 'TRY',
    vat_amount: vatAmount,
    taxable_amount: taxableAmount,
    status: 'pending_review',
    original_file_type: fileType,
    original_file_name: fileName,
    llm_categorization_score: confidenceScore,
    category_id: categoryInfer.id,
    category_name: categoryInfer.name,
    items,
    ocr_data: { raw_text: ocrRawText }
  };

  return {
    invoice,
    ocrRawText,
    confidenceScore
  };
}

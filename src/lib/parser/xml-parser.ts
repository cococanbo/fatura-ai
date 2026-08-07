import { Invoice, InvoiceItem } from '../types';

/**
 * Parses Turkish e-Fatura / e-Arşiv UBL-TR XML content
 */
export function parseEFaturaXML(xmlText: string, businessId: string): Partial<Invoice> {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

  // Helper for tag text extraction (handling namespaces)
  const getTagValue = (tagName: string, parent: Element | Document = xmlDoc): string => {
    // Try exact tag or with namespaces (cbc:Name, Name, etc.)
    const el = parent.getElementsByTagName(tagName)[0] || 
               parent.getElementsByTagName(`cbc:${tagName}`)[0] ||
               parent.getElementsByTagName(`cac:${tagName}`)[0];
    return el ? el.textContent?.trim() || '' : '';
  };

  // Invoice Number
  const invoiceNumber = getTagValue('ID') || `GIB${Date.now().toString().slice(-10)}`;
  
  // Invoice Date
  const invoiceDate = getTagValue('IssueDate') || new Date().toISOString().split('T')[0];
  const dueDate = getTagValue('PaymentDueDate') || undefined;

  // Vendor / Supplier details
  let vendorName = 'Bilinmeyen Satıcı';
  let vendorTaxId = '';

  const supplierParty = xmlDoc.getElementsByTagName('cac:AccountingSupplierParty')[0] || 
                        xmlDoc.getElementsByTagName('AccountingSupplierParty')[0];
  if (supplierParty) {
    const partyName = supplierParty.getElementsByTagName('cbc:Name')[0] || 
                      supplierParty.getElementsByTagName('Name')[0];
    if (partyName && partyName.textContent) {
      vendorName = partyName.textContent.trim();
    }

    const companyID = supplierParty.getElementsByTagName('cbc:CompanyID')[0] || 
                      supplierParty.getElementsByTagName('CompanyID')[0];
    if (companyID && companyID.textContent) {
      vendorTaxId = companyID.textContent.trim();
    }
  }

  // Monetary Totals
  let totalAmount = 0;
  let vatAmount = 0;
  let taxableAmount = 0;

  const monetaryTotal = xmlDoc.getElementsByTagName('cac:LegalMonetaryTotal')[0] || 
                        xmlDoc.getElementsByTagName('LegalMonetaryTotal')[0];
  if (monetaryTotal) {
    const payableAmount = monetaryTotal.getElementsByTagName('cbc:PayableAmount')[0] || 
                          monetaryTotal.getElementsByTagName('PayableAmount')[0];
    if (payableAmount && payableAmount.textContent) {
      totalAmount = parseFloat(payableAmount.textContent);
    }

    const lineExtensionAmount = monetaryTotal.getElementsByTagName('cbc:TaxExclusiveAmount')[0] || 
                                 monetaryTotal.getElementsByTagName('TaxExclusiveAmount')[0];
    if (lineExtensionAmount && lineExtensionAmount.textContent) {
      taxableAmount = parseFloat(lineExtensionAmount.textContent);
    }
  }

  const taxTotal = xmlDoc.getElementsByTagName('cac:TaxTotal')[0] || 
                   xmlDoc.getElementsByTagName('TaxTotal')[0];
  if (taxTotal) {
    const taxAmount = taxTotal.getElementsByTagName('cbc:TaxAmount')[0] || 
                      taxTotal.getElementsByTagName('TaxAmount')[0];
    if (taxAmount && taxAmount.textContent) {
      vatAmount = parseFloat(taxAmount.textContent);
    }
  }

  if (taxableAmount === 0 && totalAmount > 0 && vatAmount > 0) {
    taxableAmount = totalAmount - vatAmount;
  }

  // Parse Line Items
  const items: InvoiceItem[] = [];
  const lineNodes = xmlDoc.getElementsByTagName('cac:InvoiceLine') || 
                    xmlDoc.getElementsByTagName('InvoiceLine');

  for (let i = 0; i < lineNodes.length; i++) {
    const line = lineNodes[i];
    const itemDesc = getTagValue('Name', line) || getTagValue('Description', line) || `Kalem #${i + 1}`;
    
    const qtyStr = getTagValue('InvoicedQuantity', line) || getTagValue('Quantity', line) || '1';
    const quantity = parseFloat(qtyStr) || 1;

    const lineTotalStr = getTagValue('LineExtensionAmount', line) || '0';
    const lineTotal = parseFloat(lineTotalStr) || 0;

    const unitPriceStr = getTagValue('PriceAmount', line) || '0';
    const unitPrice = parseFloat(unitPriceStr) || (quantity > 0 ? lineTotal / quantity : 0);

    const vatPercentStr = getTagValue('Percent', line) || '20';
    const vatRate = parseFloat(vatPercentStr) || 20;

    items.push({
      id: `item-${i + 1}-${Date.now()}`,
      invoice_id: '',
      description: itemDesc,
      quantity,
      unit_price: unitPrice,
      line_total: lineTotal,
      vat_rate: vatRate,
    });
  }

  // Determine category suggestion based on vendor and items
  const categorySuggestion = inferCategory(vendorName, items);

  return {
    business_id: businessId,
    invoice_number: invoiceNumber,
    invoice_date: invoiceDate,
    due_date: dueDate,
    vendor_name: vendorName,
    vendor_tax_id: vendorTaxId,
    total_amount: totalAmount,
    currency: 'TRY',
    vat_amount: vatAmount,
    taxable_amount: taxableAmount,
    status: 'pending_review',
    original_file_type: 'xml',
    llm_categorization_score: 98, // XML e-Fatura has high accuracy
    category_id: categorySuggestion.id,
    category_name: categorySuggestion.name,
    items,
  };
}

/**
 * Intelligent categorization logic based on Turkish vendor names and descriptions
 */
export function inferCategory(vendor: string, items: InvoiceItem[]): { id: string; name: string; score: number } {
  const text = (vendor + ' ' + items.map(i => i.description).join(' ')).toLowerCase();

  if (text.includes('petrol') || text.includes('shell') || text.includes('bp') || text.includes('opet') || text.includes('uplaş') || text.includes('akaryakıt') || text.includes('otopark') || text.includes('uber') || text.includes('taksi')) {
    return { id: 'cat-uyl', name: 'Ulaşım & Akaryakıt', score: 95 };
  }
  if (text.includes('migros') || text.includes('carrefour') || text.includes('bim') || text.includes('a101') || text.includes('restoran') || text.includes('kafe') || text.includes('yemek') || text.includes('sodexo') || text.includes('multinet') || text.includes('ticket')) {
    return { id: 'cat-ymk', name: 'Yemek & Temsil', score: 92 };
  }
  if (text.includes('google') || text.includes('aws') || text.includes('microsoft') || text.includes('turkcell') || text.includes('vodafone') || text.includes('telekom') || text.includes('yazılım') || text.includes('sunucu') || text.includes('host') || text.includes('domain') || text.includes('slack') || text.includes('zoom')) {
    return { id: 'cat-yaz', name: 'Yazılım & Bilişim', score: 96 };
  }
  if (text.includes('elektrik') || text.includes('enerjisa') || text.includes('iski') || text.includes('su') || text.includes('doğalgaz') || text.includes('igdaş') || text.includes('aidat')) {
    return { id: 'cat-fat', name: 'Fatura & Abonelikler', score: 94 };
  }
  if (text.includes('ofis') || text.includes('kırtasiye') || text.includes('kağıt') || text.includes('toner') || text.includes('d&r') || text.includes('klasör')) {
    return { id: 'cat-ofs', name: 'Ofis Malzemeleri', score: 90 };
  }
  if (text.includes('danışmanlık') || text.includes('hukuk') || text.includes('mali müşavir') || text.includes('muhasebe') || text.includes('avukat') || text.includes('noter')) {
    return { id: 'cat-dnz', name: 'Danışmanlık & Hizmet', score: 88 };
  }

  return { id: 'cat-dgr', name: 'Diğer Genel Giderler', score: 75 };
}

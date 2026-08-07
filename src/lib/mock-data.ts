import { Invoice, Category, Business, AccountingIntegration } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-uyl', name: 'Ulaşım & Akaryakıt', code: '770.01', color: 'blue', is_system_default: true, created_at: '2026-01-01' },
  { id: 'cat-ymk', name: 'Yemek & Temsil', code: '770.02', color: 'amber', is_system_default: true, created_at: '2026-01-01' },
  { id: 'cat-yaz', name: 'Yazılım & Bilişim', code: '770.03', color: 'indigo', is_system_default: true, created_at: '2026-01-01' },
  { id: 'cat-fat', name: 'Fatura & Abonelikler', code: '770.04', color: 'emerald', is_system_default: true, created_at: '2026-01-01' },
  { id: 'cat-ofs', name: 'Ofis Malzemeleri', code: '770.05', color: 'purple', is_system_default: true, created_at: '2026-01-01' },
  { id: 'cat-dnz', name: 'Danışmanlık & Hizmet', code: '770.06', color: 'rose', is_system_default: true, created_at: '2026-01-01' },
  { id: 'cat-dgr', name: 'Diğer Genel Giderler', code: '770.99', color: 'slate', is_system_default: true, created_at: '2026-01-01' }
];

export const INITIAL_BUSINESS: Business = {
  id: 'biz-101',
  user_id: 'user-01',
  name: 'Atlas Teknoloji ve Danışmanlık A.Ş.',
  tax_id: '9840512839',
  tax_office: 'Maslak Vergi Dairesi',
  address: 'Büyükdere Cad. No: 195, Levent, Beşiktaş / İstanbul',
  created_at: '2026-01-15'
};

export const INITIAL_INTEGRATIONS: AccountingIntegration[] = [
  { id: 'int-1', provider: 'logo', name: 'Logo Yazılım (Logo Go / Tiger)', connected: true, company_code: '01.001', last_sync_at: '2026-08-07T14:30:00Z' },
  { id: 'int-2', provider: 'mikro', name: 'Mikro Yazılım (Mikro Fly / Run)', connected: false, company_code: '', last_sync_at: undefined },
  { id: 'int-3', provider: 'zirve', name: 'Zirve Yazılım (Zirve Finansman)', connected: true, company_code: 'ZIRVE2026', last_sync_at: '2026-08-06T09:15:00Z' },
  { id: 'int-4', provider: 'paraşüt', name: 'Paraşüt Online Muhasebe', connected: false, company_code: '', last_sync_at: undefined }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-001',
    business_id: 'biz-101',
    invoice_number: 'GIB2026000004812',
    invoice_date: '2026-08-05',
    vendor_name: 'Google Cloud EMEA Limited',
    vendor_tax_id: '9840112845',
    total_amount: 6290.00,
    currency: 'TRY',
    vat_amount: 1048.33,
    taxable_amount: 5241.67,
    status: 'approved',
    original_file_type: 'xml',
    original_file_name: 'GIB2026000004812_GoogleCloud.xml',
    llm_categorization_score: 98,
    category_id: 'cat-yaz',
    category_name: 'Yazılım & Bilişim',
    created_at: '2026-08-05T10:12:00Z',
    updated_at: '2026-08-05T10:15:00Z',
    items: [
      { id: 'it-1', invoice_id: 'inv-001', description: 'Compute Engine Virtual Machine Instance (n2-standard-4)', quantity: 1, unit_price: 3841.67, line_total: 3841.67, vat_rate: 20 },
      { id: 'it-2', invoice_id: 'inv-001', description: 'Cloud Storage & egress bandwidth', quantity: 1, unit_price: 1400.00, line_total: 1400.00, vat_rate: 20 }
    ]
  },
  {
    id: 'inv-002',
    business_id: 'biz-101',
    invoice_number: 'FT202688410294',
    invoice_date: '2026-08-03',
    vendor_name: 'Shell & Turcas Petrol A.Ş.',
    vendor_tax_id: '7690014582',
    total_amount: 2580.00,
    currency: 'TRY',
    vat_amount: 430.00,
    taxable_amount: 2150.00,
    status: 'approved',
    original_file_type: 'pdf',
    original_file_name: 'Fatura_Shell_Ağustos2026.pdf',
    llm_categorization_score: 94,
    category_id: 'cat-uyl',
    category_name: 'Ulaşım & Akaryakıt',
    created_at: '2026-08-03T16:45:00Z',
    updated_at: '2026-08-03T16:50:00Z',
    items: [
      { id: 'it-3', invoice_id: 'inv-002', description: 'Shell V-Power Kurşunsuz 95 Benzin (48.5 Litre)', quantity: 48.5, unit_price: 44.33, line_total: 2150.00, vat_rate: 20 }
    ]
  },
  {
    id: 'inv-003',
    business_id: 'biz-101',
    invoice_number: 'EFT202609124810',
    invoice_date: '2026-08-01',
    vendor_name: 'Teknosa İç ve Dış Ticaret A.Ş.',
    vendor_tax_id: '8360045129',
    total_amount: 15400.00,
    currency: 'TRY',
    vat_amount: 2566.67,
    taxable_amount: 12833.33,
    status: 'pending_review',
    original_file_type: 'png',
    original_file_name: 'Teknosa_Ofis_Ekipman.png',
    llm_categorization_score: 89,
    category_id: 'cat-ofs',
    category_name: 'Ofis Malzemeleri',
    created_at: '2026-08-01T11:20:00Z',
    updated_at: '2026-08-01T11:20:00Z',
    items: [
      { id: 'it-4', invoice_id: 'inv-003', description: 'Dell UltraSharp 27" 4K Monitör', quantity: 1, unit_price: 11200.00, line_total: 11200.00, vat_rate: 20 },
      { id: 'it-5', invoice_id: 'inv-003', description: 'Logitech MX Anywhere 3S Mouse', quantity: 1, unit_price: 1633.33, line_total: 1633.33, vat_rate: 20 }
    ]
  },
  {
    id: 'inv-004',
    business_id: 'biz-101',
    invoice_number: 'MGR202600124890',
    invoice_date: '2026-07-28',
    vendor_name: 'Migros Ticaret A.Ş.',
    vendor_tax_id: '6200054710',
    total_amount: 1340.50,
    currency: 'TRY',
    vat_amount: 121.86,
    taxable_amount: 1218.64,
    status: 'approved',
    original_file_type: 'pdf',
    original_file_name: 'Migros_Ofis_Mutfak.pdf',
    llm_categorization_score: 91,
    category_id: 'cat-ymk',
    category_name: 'Yemek & Temsil',
    created_at: '2026-07-28T14:10:00Z',
    updated_at: '2026-07-28T14:12:00Z',
    items: [
      { id: 'it-6', invoice_id: 'inv-004', description: 'Nespresso Kapsül Kahve Seti 100\'lü', quantity: 1, unit_price: 890.00, line_total: 890.00, vat_rate: 10 },
      { id: 'it-7', invoice_id: 'inv-004', description: 'Kuruyemiş & Atıştırmalık Ofis İkram Paketi', quantity: 1, unit_price: 328.64, line_total: 328.64, vat_rate: 10 }
    ]
  },
  {
    id: 'inv-005',
    business_id: 'biz-101',
    invoice_number: 'ENJ202600984123',
    invoice_date: '2026-07-25',
    vendor_name: 'Enerjisa Elektrik Perakende A.Ş.',
    vendor_tax_id: '3350419823',
    total_amount: 9360.00,
    currency: 'TRY',
    vat_amount: 1560.00,
    taxable_amount: 7800.00,
    status: 'approved',
    original_file_type: 'xml',
    original_file_name: 'Enerjisa_Temmuz2026.xml',
    llm_categorization_score: 96,
    category_id: 'cat-fat',
    category_name: 'Fatura & Abonelikler',
    created_at: '2026-07-25T09:00:00Z',
    updated_at: '2026-07-25T09:05:00Z',
    items: [
      { id: 'it-8', invoice_id: 'inv-005', description: 'Ticari İletme Elektrik Tüketimi Temmuz 2026', quantity: 1, unit_price: 7800.00, line_total: 7800.00, vat_rate: 20 }
    ]
  }
];

// Helper functions for Local Storage persistence
const LOCAL_STORAGE_KEY_INVOICES = 'faturaai_invoices_v1';
const LOCAL_STORAGE_KEY_CATEGORIES = 'faturaai_categories_v1';
const LOCAL_STORAGE_KEY_BUSINESS = 'faturaai_business_v1';
const LOCAL_STORAGE_KEY_INTEGRATIONS = 'faturaai_integrations_v1';

export function getStoredInvoices(): Invoice[] {
  if (typeof window === 'undefined') return INITIAL_INVOICES;
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY_INVOICES);
  if (!stored) {
    localStorage.setItem(LOCAL_STORAGE_KEY_INVOICES, JSON.stringify(INITIAL_INVOICES));
    return INITIAL_INVOICES;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return INITIAL_INVOICES;
  }
}

export function saveInvoices(invoices: Invoice[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_STORAGE_KEY_INVOICES, JSON.stringify(invoices));
}

export function getStoredCategories(): Category[] {
  if (typeof window === 'undefined') return INITIAL_CATEGORIES;
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY_CATEGORIES);
  if (!stored) {
    localStorage.setItem(LOCAL_STORAGE_KEY_CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
    return INITIAL_CATEGORIES;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return INITIAL_CATEGORIES;
  }
}

export function saveCategories(categories: Category[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_STORAGE_KEY_CATEGORIES, JSON.stringify(categories));
}

export function getStoredBusiness(): Business {
  if (typeof window === 'undefined') return INITIAL_BUSINESS;
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY_BUSINESS);
  if (!stored) {
    localStorage.setItem(LOCAL_STORAGE_KEY_BUSINESS, JSON.stringify(INITIAL_BUSINESS));
    return INITIAL_BUSINESS;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return INITIAL_BUSINESS;
  }
}

export function saveBusiness(business: Business) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_STORAGE_KEY_BUSINESS, JSON.stringify(business));
}

export function getStoredIntegrations(): AccountingIntegration[] {
  if (typeof window === 'undefined') return INITIAL_INTEGRATIONS;
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY_INTEGRATIONS);
  if (!stored) {
    localStorage.setItem(LOCAL_STORAGE_KEY_INTEGRATIONS, JSON.stringify(INITIAL_INTEGRATIONS));
    return INITIAL_INTEGRATIONS;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return INITIAL_INTEGRATIONS;
  }
}

export function saveIntegrations(integrations: AccountingIntegration[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_STORAGE_KEY_INTEGRATIONS, JSON.stringify(integrations));
}

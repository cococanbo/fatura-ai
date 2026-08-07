export type InvoiceStatus = 'pending_review' | 'approved' | 'rejected';

export interface User {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  created_at: string;
}

export interface Business {
  id: string;
  user_id: string;
  name: string;
  tax_id?: string;
  tax_office?: string;
  address?: string;
  created_at: string;
}

export interface Category {
  id: string;
  business_id?: string;
  name: string;
  code?: string;
  color?: string;
  is_system_default: boolean;
  created_at: string;
}

export interface InvoiceItem {
  id: string;
  invoice_id: string;
  category_id?: string;
  description: string;
  quantity: number;
  unit_price: number;
  line_total: number;
  vat_rate: number; // e.g. 20, 10, 8, 1
  created_at?: string;
}

export interface Invoice {
  id: string;
  business_id: string;
  invoice_number: string;
  invoice_date: string;
  due_date?: string;
  vendor_name: string;
  vendor_tax_id?: string;
  total_amount: number;
  currency: string; // 'TRY', 'USD', 'EUR'
  vat_amount: number;
  taxable_amount?: number; // Matrah
  status: InvoiceStatus;
  original_file_url?: string;
  original_file_type?: 'pdf' | 'png' | 'jpg' | 'xml';
  original_file_name?: string;
  ocr_data?: Record<string, unknown>;
  llm_categorization_score: number; // 0-100
  category_id?: string;
  category_name?: string;
  items?: InvoiceItem[];
  created_at: string;
  updated_at: string;
}

export interface AccountingIntegration {
  id: string;
  provider: 'logo' | 'mikro' | 'zirve' | 'paraşüt';
  name: string;
  connected: boolean;
  api_key?: string;
  company_code?: string;
  last_sync_at?: string;
}

export interface EmailInboxSettings {
  inbox_email: string;
  auto_process: boolean;
  notify_on_receive: boolean;
}

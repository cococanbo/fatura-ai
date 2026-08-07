'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getStoredInvoices, saveInvoices, getStoredCategories } from '@/lib/mock-data';
import { Invoice, InvoiceItem, Category } from '@/lib/types';
import {
  FileText,
  Sparkles,
  Save,
  CheckCircle2,
  Trash2,
  Plus,
  ArrowLeft,
  ShieldCheck,
  Building2,
  Tag,
  Receipt,
  FileCode,
  Check
} from 'lucide-react';

export default function InvoiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const invoiceId = params.id as string;

  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSavedSuccess, setIsSavedSuccess] = useState(false);

  useEffect(() => {
    const allInvoices = getStoredInvoices();
    const found = allInvoices.find((i) => i.id === invoiceId) || allInvoices[0];
    setInvoice(found ? { ...found } : null);
    setCategories(getStoredCategories());
  }, [invoiceId]);

  if (!invoice) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleFieldChange = (field: keyof Invoice, value: unknown) => {
    setInvoice((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: unknown) => {
    if (!invoice || !invoice.items) return;
    const updatedItems = [...invoice.items];
    const item = { ...updatedItems[index], [field]: value };

    // Recalculate line total if qty or price changes
    if (field === 'quantity' || field === 'unit_price') {
      const qty = field === 'quantity' ? (value as number) : item.quantity;
      const price = field === 'unit_price' ? (value as number) : item.unit_price;
      item.line_total = Math.round(qty * price * 100) / 100;
    }

    updatedItems[index] = item;

    // Recalculate totals
    const newTaxable = updatedItems.reduce((acc, curr) => acc + curr.line_total, 0);
    const newVat = updatedItems.reduce((acc, curr) => acc + (curr.line_total * (curr.vat_rate / 100)), 0);
    const newTotal = Math.round((newTaxable + newVat) * 100) / 100;

    setInvoice({
      ...invoice,
      items: updatedItems,
      taxable_amount: newTaxable,
      vat_amount: newVat,
      total_amount: newTotal
    });
  };

  const handleAddItem = () => {
    if (!invoice) return;
    const newItem: InvoiceItem = {
      id: `it-new-${Date.now()}`,
      invoice_id: invoice.id,
      description: 'Yeni Hizmet / Ürün Kalemi',
      quantity: 1,
      unit_price: 1000,
      line_total: 1000,
      vat_rate: 20
    };

    const items = [...(invoice.items || []), newItem];
    const newTaxable = items.reduce((acc, curr) => acc + curr.line_total, 0);
    const newVat = items.reduce((acc, curr) => acc + (curr.line_total * (curr.vat_rate / 100)), 0);
    const newTotal = Math.round((newTaxable + newVat) * 100) / 100;

    setInvoice({
      ...invoice,
      items,
      taxable_amount: newTaxable,
      vat_amount: newVat,
      total_amount: newTotal
    });
  };

  const handleDeleteItem = (index: number) => {
    if (!invoice || !invoice.items) return;
    const items = invoice.items.filter((_, idx) => idx !== index);
    const newTaxable = items.reduce((acc, curr) => acc + curr.line_total, 0);
    const newVat = items.reduce((acc, curr) => acc + (curr.line_total * (curr.vat_rate / 100)), 0);
    const newTotal = Math.round((newTaxable + newVat) * 100) / 100;

    setInvoice({
      ...invoice,
      items,
      taxable_amount: newTaxable,
      vat_amount: newVat,
      total_amount: newTotal
    });
  };

  const handleSave = () => {
    const allInvoices = getStoredInvoices();
    const index = allInvoices.findIndex((i) => i.id === invoice.id);
    let updatedList: Invoice[] = [];

    if (index >= 0) {
      updatedList = [...allInvoices];
      updatedList[index] = { ...invoice, updated_at: new Date().toISOString() };
    } else {
      updatedList = [invoice, ...allInvoices];
    }

    saveInvoices(updatedList);
    setIsSavedSuccess(true);
    setTimeout(() => setIsSavedSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => router.push('/dashboard/invoices')}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2 font-mono">
                  {invoice.invoice_number}
                  <span className="text-xs uppercase font-bold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                    {invoice.original_file_type}
                  </span>
                </h1>
                <p className="text-xs text-slate-400">Fatura detaylarını düzenleyin ve muhasebeleştirin</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {isSavedSuccess && (
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-800/50">
                  <Check className="w-4 h-4" /> Değişiklikler Kaydedildi
                </span>
              )}

              <button
                type="button"
                onClick={handleSave}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Faturayı Kaydet & Onayla</span>
              </button>
            </div>
          </div>

          {/* AI Confidence Badge Bar */}
          <div className="p-4 rounded-2xl glass-panel border border-indigo-500/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-950 border border-indigo-700/40 flex items-center justify-center text-cyan-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  Yapay Zeka Ayrıştırma Doğruluğu: %{invoice.llm_categorization_score}
                </div>
                <p className="text-[11px] text-slate-400">
                  Fatura numarası, satıcı VKN ve KDV oranları AI modeli tarafından yüksek güvenle çıkarıldı.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Durum:</span>
              <select
                value={invoice.status}
                onChange={(e) => handleFieldChange('status', e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="pending_review">Bekliyor (Review)</option>
                <option value="approved">Onaylandı (Approved)</option>
                <option value="rejected">Reddedildi (Rejected)</option>
              </select>
            </div>
          </div>

          {/* Grid Layout: Left Document Metadata / Right Editable Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left: General Info Card & Raw OCR preview */}
            <div className="space-y-6 lg:col-span-1">
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  <span>Satıcı ve Belge Özeti</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-400 block mb-1">Satıcı Firma Unvanı</label>
                    <input
                      type="text"
                      value={invoice.vendor_name}
                      onChange={(e) => handleFieldChange('vendor_name', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 font-semibold text-xs focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1">Satıcı VKN / TCKN</label>
                    <input
                      type="text"
                      value={invoice.vendor_tax_id || ''}
                      onChange={(e) => handleFieldChange('vendor_tax_id', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 font-mono text-xs focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1">Fatura Numarası</label>
                    <input
                      type="text"
                      value={invoice.invoice_number}
                      onChange={(e) => handleFieldChange('invoice_number', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 font-mono text-xs focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-slate-400 block mb-1">Fatura Tarihi</label>
                      <input
                        type="date"
                        value={invoice.invoice_date}
                        onChange={(e) => handleFieldChange('invoice_date', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:border-cyan-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1">Gider Kategorisi</label>
                      <select
                        value={invoice.category_id || ''}
                        onChange={(e) => {
                          const cat = categories.find((c) => c.id === e.target.value);
                          setInvoice({
                            ...invoice,
                            category_id: e.target.value,
                            category_name: cat ? cat.name : invoice.category_name
                          });
                        }}
                        className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:border-cyan-500 focus:outline-none"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                </div>
              </div>

              {/* Raw OCR Text Box */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <FileCode className="w-4 h-4 text-indigo-400" />
                  <span>Tesseract OCR / XML Ham Metin Çıktısı</span>
                </h4>
                <textarea
                  readOnly
                  rows={6}
                  value={
                    invoice.ocr_data?.raw_text
                      ? (invoice.ocr_data.raw_text as string)
                      : `[Ham Metin Taraması]\nFATURA NO: ${invoice.invoice_number}\nSATICI: ${invoice.vendor_name}\nTOPLAM: ${invoice.total_amount} TL`
                  }
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-900 text-[11px] font-mono text-slate-400 leading-relaxed resize-none focus:outline-none"
                />
              </div>
            </div>

            {/* Right: Line Items & Totals Editor */}
            <div className="space-y-6 lg:col-span-2">
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-cyan-400" />
                    <span>Fatura Satır Kalemleri (Invoice Items)</span>
                  </h3>

                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-400 font-semibold text-xs flex items-center gap-1 border border-slate-800 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Kalem Ekle</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase">
                        <th className="py-2.5 px-2">Açıklama</th>
                        <th className="py-2.5 px-2 w-20">Miktar</th>
                        <th className="py-2.5 px-2 w-28 text-right">Birim Fiyat</th>
                        <th className="py-2.5 px-2 w-24 text-center">KDV %</th>
                        <th className="py-2.5 px-2 w-28 text-right">Toplam</th>
                        <th className="py-2.5 px-2 w-10"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-medium">
                      {(invoice.items || []).map((item, idx) => (
                        <tr key={item.id || idx}>
                          <td className="py-2 px-2">
                            <input
                              type="text"
                              value={item.description}
                              onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
                            />
                          </td>

                          <td className="py-2 px-2">
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => handleItemChange(idx, 'quantity', parseFloat(e.target.value) || 1)}
                              className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 text-center font-mono focus:border-cyan-500 focus:outline-none"
                            />
                          </td>

                          <td className="py-2 px-2">
                            <input
                              type="number"
                              step="0.01"
                              value={item.unit_price}
                              onChange={(e) => handleItemChange(idx, 'unit_price', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 text-right font-mono focus:border-cyan-500 focus:outline-none"
                            />
                          </td>

                          <td className="py-2 px-2 text-center">
                            <select
                              value={item.vat_rate}
                              onChange={(e) => handleItemChange(idx, 'vat_rate', parseFloat(e.target.value))}
                              className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
                            >
                              <option value="20">%20</option>
                              <option value="10">%10</option>
                              <option value="8">%8</option>
                              <option value="1">%1</option>
                              <option value="0">%0</option>
                            </select>
                          </td>

                          <td className="py-2 px-2 text-right font-mono font-bold text-white">
                            {item.line_total.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                          </td>

                          <td className="py-2 px-2 text-center">
                            <button
                              type="button"
                              onClick={() => handleDeleteItem(idx)}
                              className="p-1 rounded text-slate-500 hover:text-rose-400 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Calculation Totals Breakdown Box */}
                <div className="mt-6 pt-4 border-t border-slate-800 space-y-2 text-xs font-mono max-w-xs ml-auto">
                  <div className="flex justify-between text-slate-400">
                    <span>Matrah (KDV Haric):</span>
                    <span>{(invoice.taxable_amount || 0).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺</span>
                  </div>

                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Hesaplanan KDV:</span>
                    <span>{invoice.vat_amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺</span>
                  </div>

                  <div className="flex justify-between text-white font-extrabold text-base pt-2 border-t border-slate-800">
                    <span>Genel Toplam:</span>
                    <span className="text-cyan-400">
                      {invoice.total_amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

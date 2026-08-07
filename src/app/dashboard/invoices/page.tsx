'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getStoredInvoices, saveInvoices, getStoredCategories } from '@/lib/mock-data';
import { Invoice, Category, InvoiceStatus } from '@/lib/types';
import {
  FileSpreadsheet,
  Search,
  Filter,
  Download,
  Eye,
  Trash2,
  CheckCircle2,
  Clock,
  Sparkles,
  Plus
} from 'lucide-react';

export default function InvoicesListPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  useEffect(() => {
    setInvoices(getStoredInvoices());
    setCategories(getStoredCategories());
  }, []);

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.invoice_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.vendor_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inv.vendor_tax_id && inv.vendor_tax_id.includes(searchTerm));

    const matchesCategory =
      selectedCategory === 'all' || inv.category_id === selectedCategory;

    const matchesStatus =
      selectedStatus === 'all' || inv.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleDelete = (id: string) => {
    const updated = invoices.filter((i) => i.id !== id);
    setInvoices(updated);
    saveInvoices(updated);
  };

  const handleExportCSV = () => {
    const headers = ['Fatura No', 'Satıcı', 'VKN', 'Tarih', 'Kategori', 'Matrah', 'KDV', 'Toplam', 'Durum'];
    const rows = filteredInvoices.map((i) => [
      i.invoice_number,
      `"${i.vendor_name}"`,
      i.vendor_tax_id || '',
      i.invoice_date,
      `"${i.category_name || ''}"`,
      i.taxable_amount || 0,
      i.vat_amount,
      i.total_amount,
      i.status
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `fatura_raporu_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Tüm Faturalar ({filteredInvoices.length})
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                İşlenmiş e-Fatura XML ve OCR taranmış belgelerinizin tam listesi
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleExportCSV}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>CSV Dışa Aktar</span>
              </button>

              <Link
                href="/dashboard/invoices/upload"
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Fatura Yükle</span>
              </Link>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-800/90 flex flex-col md:flex-row items-center gap-4">
            
            {/* Search input */}
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Fatura No, Satıcı Firma veya VKN ile ara..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Category Dropdown */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="all">Tüm Kategoriler</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Dropdown */}
            <div className="w-full md:w-auto">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full md:w-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="all">Tüm Durumlar</option>
                <option value="approved">Onaylananlar</option>
                <option value="pending_review">İnceleme Bekleyenler</option>
                <option value="rejected">Reddedilenler</option>
              </select>
            </div>

          </div>

          {/* Datatable */}
          <div className="glass-panel rounded-2xl border border-slate-800/90 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider bg-slate-950/40">
                    <th className="py-3.5 px-4">Fatura No</th>
                    <th className="py-3.5 px-4">Satıcı & VKN</th>
                    <th className="py-3.5 px-4">Tarih</th>
                    <th className="py-3.5 px-4">Kategori</th>
                    <th className="py-3.5 px-4 text-right">Matrah (₺)</th>
                    <th className="py-3.5 px-4 text-right">KDV (₺)</th>
                    <th className="py-3.5 px-4 text-right">Toplam (₺)</th>
                    <th className="py-3.5 px-4 text-center">AI Güven</th>
                    <th className="py-3.5 px-4 text-center">Durum</th>
                    <th className="py-3.5 px-4 text-right">İşlemler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-medium">
                  {filteredInvoices.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-12 text-center text-slate-500">
                        Arama kriterlerine uygun fatura bulunamadı.
                      </td>
                    </tr>
                  ) : (
                    filteredInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-white font-mono">{inv.invoice_number}</div>
                          <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/40">
                            {inv.original_file_type}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="text-slate-200 font-semibold">{inv.vendor_name}</div>
                          <div className="text-[10px] text-slate-500 font-mono">VKN: {inv.vendor_tax_id || '-'}</div>
                        </td>

                        <td className="py-3.5 px-4 text-slate-300">
                          {inv.invoice_date}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-full text-[11px] bg-slate-900 border border-slate-700 text-slate-300 inline-flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                            {inv.category_name}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-right font-mono text-slate-300">
                          {(inv.taxable_amount || 0).toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
                        </td>

                        <td className="py-3.5 px-4 text-right font-mono text-emerald-400">
                          {inv.vat_amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
                        </td>

                        <td className="py-3.5 px-4 text-right font-mono font-bold text-white">
                          {inv.total_amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
                        </td>

                        <td className="py-3.5 px-4 text-center">
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-800/40">
                            %{inv.llm_categorization_score}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 text-center">
                          {inv.status === 'approved' ? (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800/50">
                              Onaylandı
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-950 text-amber-300 border border-amber-800/50">
                              Bekliyor
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <Link
                              href={`/dashboard/invoices/${inv.id}`}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 transition-colors"
                              title="Düzenle / İncele"
                            >
                              <Eye className="w-4 h-4" />
                            </Link>

                            <button
                              type="button"
                              onClick={() => handleDelete(inv.id)}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 transition-colors"
                              title="Sil"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

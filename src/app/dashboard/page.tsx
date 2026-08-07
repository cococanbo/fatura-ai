'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getStoredInvoices, getStoredCategories } from '@/lib/mock-data';
import { Invoice, Category } from '@/lib/types';
import {
  UploadCloud,
  FileSpreadsheet,
  Clock,
  CheckCircle2,
  TrendingUp,
  Receipt,
  Sparkles,
  ArrowUpRight,
  Eye,
  Edit,
  Filter,
  Plus
} from 'lucide-react';

export default function DashboardOverview() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    setInvoices(getStoredInvoices());
    setCategories(getStoredCategories());
  }, []);

  const totalAmount = invoices.reduce((acc, curr) => acc + curr.total_amount, 0);
  const totalVat = invoices.reduce((acc, curr) => acc + curr.vat_amount, 0);
  const pendingCount = invoices.filter((i) => i.status === 'pending_review').length;
  const approvedCount = invoices.filter((i) => i.status === 'approved').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto">
          
          {/* Header & Quick Action */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Finansal Genel Bakış
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Ağustos 2026 fatura ve gider ayrıştırma hareketleriniz
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/dashboard/invoices/upload"
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Hızlı Fatura Yükle (OCR/XML)</span>
              </Link>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* Metric 1 */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800/90 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">Aylık Toplam Gider</span>
                <div className="w-8 h-8 rounded-lg bg-indigo-950/80 border border-indigo-700/40 flex items-center justify-center text-indigo-400">
                  <Receipt className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-white mt-3 font-mono">
                {totalAmount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
              </p>
              <div className="mt-2 flex items-center text-[11px] text-emerald-400 font-medium gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Geçen aya göre %8.2 daha optimize</span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800/90 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">İndirilecek KDV Toplamı</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-700/40 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-emerald-400 mt-3 font-mono">
                {totalVat.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
              </p>
              <div className="mt-2 text-[11px] text-slate-400">
                KDV Beyannamesine hazır
              </div>
            </div>

            {/* Metric 3 */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800/90 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">İşlenen Fatura Adedi</span>
                <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-700/40 flex items-center justify-center text-cyan-400">
                  <FileSpreadsheet className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-white mt-3 font-mono">
                {invoices.length} <span className="text-xs font-normal text-slate-400">Adet</span>
              </p>
              <div className="mt-2 text-[11px] text-slate-400">
                {approvedCount} Onaylandı · {pendingCount} Beklemede
              </div>
            </div>

            {/* Metric 4 */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800/90 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">İnceleme Bekleyenler</span>
                <div className="w-8 h-8 rounded-lg bg-amber-950/80 border border-amber-700/40 flex items-center justify-center text-amber-400">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-amber-400 mt-3 font-mono">
                {pendingCount} <span className="text-xs font-normal text-slate-400">Fatura</span>
              </p>
              <div className="mt-2 text-[11px] text-amber-300 font-medium">
                Kontrol ve kategorizasyon bekliyor
              </div>
            </div>

          </div>

          {/* Recent Invoices Datatable */}
          <div className="glass-panel rounded-2xl border border-slate-800/90 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Son Yüklenen Faturalar</h3>
                <p className="text-xs text-slate-400">OCR ve LLM tarafından işlenen fatura listesi</p>
              </div>

              <Link
                href="/dashboard/invoices"
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              >
                <span>Tümünü Gör</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="py-3 px-3">Fatura No / Tip</th>
                    <th className="py-3 px-3">Satıcı & VKN</th>
                    <th className="py-3 px-3">Tarih</th>
                    <th className="py-3 px-3">Kategori</th>
                    <th className="py-3 px-3 text-right">Toplam Tutar</th>
                    <th className="py-3 px-3 text-right">KDV</th>
                    <th className="py-3 px-3 text-center">AI Güven</th>
                    <th className="py-3 px-3 text-center">Durum</th>
                    <th className="py-3 px-3 text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-medium">
                  {invoices.slice(0, 6).map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-slate-900/60 transition-colors">
                      <td className="py-3 px-3">
                        <div className="font-bold text-white font-mono">{invoice.invoice_number}</div>
                        <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/40">
                          {invoice.original_file_type}
                        </span>
                      </td>

                      <td className="py-3 px-3">
                        <div className="text-slate-200 font-semibold">{invoice.vendor_name}</div>
                        <div className="text-[10px] text-slate-500 font-mono">VKN: {invoice.vendor_tax_id || '-'}</div>
                      </td>

                      <td className="py-3 px-3 text-slate-300">
                        {invoice.invoice_date}
                      </td>

                      <td className="py-3 px-3">
                        <span className="px-2.5 py-1 rounded-full text-[11px] bg-slate-900 border border-slate-700 text-slate-300 inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                          {invoice.category_name}
                        </span>
                      </td>

                      <td className="py-3 px-3 text-right font-mono font-bold text-white">
                        {invoice.total_amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                      </td>

                      <td className="py-3 px-3 text-right font-mono text-emerald-400">
                        {invoice.vat_amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                      </td>

                      <td className="py-3 px-3 text-center">
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-800/40">
                          %{invoice.llm_categorization_score}
                        </span>
                      </td>

                      <td className="py-3 px-3 text-center">
                        {invoice.status === 'approved' ? (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800/50">
                            Onaylandı
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-950 text-amber-300 border border-amber-800/50">
                            Bekliyor
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-3 text-right">
                        <Link
                          href={`/dashboard/invoices/${invoice.id}`}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-semibold text-[11px] inline-flex items-center gap-1 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>İncele</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

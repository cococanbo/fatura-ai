'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getStoredInvoices, getStoredCategories } from '@/lib/mock-data';
import { Invoice, Category } from '@/lib/types';
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Download,
  Receipt,
  Building2,
  FileSpreadsheet,
  Printer
} from 'lucide-react';

export default function ReportsPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    setInvoices(getStoredInvoices());
    setCategories(getStoredCategories());
  }, []);

  const totalExpense = invoices.reduce((acc, curr) => acc + curr.total_amount, 0);
  const totalVat = invoices.reduce((acc, curr) => acc + curr.vat_amount, 0);
  const totalTaxable = invoices.reduce((acc, curr) => acc + (curr.taxable_amount || curr.total_amount - curr.vat_amount), 0);

  // Calculate breakdown by category
  const categoryTotals: Record<string, number> = {};
  invoices.forEach((inv) => {
    const catName = inv.category_name || 'Diğer Genel Giderler';
    categoryTotals[catName] = (categoryTotals[catName] || 0) + inv.total_amount;
  });

  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

  // Calculate breakdown by vendor
  const vendorTotals: Record<string, number> = {};
  invoices.forEach((inv) => {
    vendorTotals[inv.vendor_name] = (vendorTotals[inv.vendor_name] || 0) + inv.total_amount;
  });

  const sortedVendors = Object.entries(vendorTotals).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col print:bg-white print:text-black">
      <div className="print:hidden">
        <Navbar />
      </div>

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <div className="print:hidden">
          <Sidebar />
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto print:p-0">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Finansal Raporlar & KDV Analizi
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Ağustos 2026 dönemi gider dağılımları ve vergi beyanname özet tablosu
              </p>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors flex items-center gap-2"
            >
              <Printer className="w-4 h-4 text-cyan-400" />
              <span>Raporu Yazdır / PDF</span>
            </button>
          </div>

          {/* KDV Tax Declaration Summary Card */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Receipt className="w-4 h-4 text-emerald-400" />
                <span>KDV Beyanname Hazırlık Özeti (Ağustos 2026)</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">VKN: 9840512839</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block mb-1">Toplam KDV Haric Matrah</span>
                <p className="text-xl font-bold text-white">
                  {totalTaxable.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block mb-1">İndirilecek Toplam KDV</span>
                <p className="text-xl font-bold text-emerald-400">
                  {totalVat.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block mb-1">Genel Toplam Harcama</span>
                <p className="text-xl font-bold text-cyan-400">
                  {totalExpense.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                </p>
              </div>
            </div>
          </div>

          {/* Grid Layout: Category Breakdown / Top Vendors */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Category Breakdown */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <PieChart className="w-4 h-4 text-cyan-400" />
                <span>Kategori Bazlı Gider Dağılımı</span>
              </h3>

              <div className="space-y-4 pt-2">
                {sortedCategories.map(([categoryName, amount]) => {
                  const percentage = totalExpense > 0 ? Math.round((amount / totalExpense) * 100) : 0;

                  return (
                    <div key={categoryName} className="space-y-1.5 text-xs">
                      <div className="flex justify-between font-semibold">
                        <span className="text-slate-200">{categoryName}</span>
                        <span className="font-mono text-white">
                          {amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺ (%{percentage})
                        </span>
                      </div>
                      
                      <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top Vendors */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-indigo-400" />
                <span>En Çok Harcama Yapılan Tedarikçiler</span>
              </h3>

              <div className="space-y-3 pt-2 text-xs">
                {sortedVendors.map(([vendorName, amount], index) => (
                  <div
                    key={vendorName}
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-indigo-950 border border-indigo-700/50 flex items-center justify-center font-bold text-cyan-300 text-xs">
                        #{index + 1}
                      </span>
                      <span className="font-semibold text-slate-200">{vendorName}</span>
                    </div>

                    <span className="font-mono font-bold text-white">
                      {amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

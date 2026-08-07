'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  UploadCloud,
  FileSpreadsheet,
  Tags,
  BarChart3,
  Building2,
  Settings,
  Sparkles,
  Zap
} from 'lucide-react';

const MENU_ITEMS = [
  { href: '/dashboard', label: 'Genel Bakış', icon: LayoutDashboard },
  { href: '/dashboard/invoices/upload', label: 'Fatura Yükle (OCR/XML)', icon: UploadCloud, highlight: true },
  { href: '/dashboard/invoices', label: 'Fatura Listesi', icon: FileSpreadsheet },
  { href: '/dashboard/categories', label: 'Gider Kategorileri', icon: Tags },
  { href: '/dashboard/reports', label: 'Raporlar & KDV', icon: BarChart3 },
  { href: '/dashboard/integrations', label: 'Muhasebe Entegrasyonu', icon: Building2 },
  { href: '/dashboard/settings', label: 'İşletme Ayarları', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 hidden md:block min-h-[calc(100vh-4rem)] border-r border-slate-800/80 bg-slate-950/60 p-4">
      <div className="flex flex-col h-full justify-between gap-6">
        <div className="space-y-6">
          
          {/* Business Info Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-950 border border-cyan-700/40 flex items-center justify-center text-cyan-400 font-bold text-sm">
                AT
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-slate-200 truncate">
                  Atlas Teknoloji A.Ş.
                </span>
                <span className="text-[11px] text-slate-400">VKN: 9840512839</span>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Paket:</span>
              <span className="px-2 py-0.5 rounded-md bg-indigo-950 border border-indigo-700/40 text-indigo-300 font-medium flex items-center gap-1">
                <Zap className="w-3 h-3 text-cyan-400" /> Profesyonel
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-600/20 text-cyan-300 border border-indigo-500/30 font-semibold shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.highlight && !isActive && (
                    <span className="ml-auto flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* AI Assistant Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-950 border border-indigo-800/40 text-xs">
          <div className="flex items-center gap-2 text-indigo-300 font-semibold mb-1">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>AI Muhasebe Asistanı</span>
          </div>
          <p className="text-slate-400 leading-relaxed text-[11px]">
            Son 30 günde <b>%98.4 doğrusal kategorizasyon</b> ile 14.2 saat zamandan tasarruf ettiniz.
          </p>
        </div>

      </div>
    </aside>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Sparkles, ArrowRight, ShieldCheck, LayoutDashboard, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const userStored = localStorage.getItem('faturaai_user');
    if (userStored || pathname.startsWith('/dashboard')) {
      setIsLoggedIn(true);
    }
  }, [pathname]);

  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <FileText className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
              Fatura<span className="text-cyan-400 font-extrabold">AI</span>
            </span>
            <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">
              e-Fatura & OCR Auto
            </span>
          </div>
        </Link>

        {/* Public Navigation */}
        {!isDashboard && (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Özellikler</a>
            <a href="#demo" className="hover:text-cyan-400 transition-colors">Nasıl Çalışır?</a>
            <a href="#pricing" className="hover:text-cyan-400 transition-colors">Fiyatlandırma</a>
            <a href="#faq" className="hover:text-cyan-400 transition-colors">SSS</a>
          </nav>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4">
          {isDashboard ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Atlas Teknoloji A.Ş.</span>
              </div>
              <Link
                href="/"
                onClick={() => {
                  localStorage.removeItem('faturaai_user');
                }}
                className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                title="Çıkış Yap"
              >
                <LogOut className="w-5 h-5" />
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition-all"
              >
                Giriş Yap
              </Link>
              <Link
                href="/dashboard"
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-md shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-200 overflow-hidden"
              >
                <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
                <span>Panolara Git</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}

import Link from 'next/link';
import { FileText, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950 text-slate-400 text-sm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-cyan-300 font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Fatura<span className="text-cyan-400">AI</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              KOBİ'ler için Türkçe e-Fatura destekli OCR+LLM tabanlı otomatik fatura/gider ayrıştırma ve muhasebeleştirme platformu.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800/30 px-3 py-1.5 rounded-lg w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>GİB e-Fatura & KVKK Uyumlu</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Ürün & Özellikler</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">e-Fatura XML Ayrıştırma</a></li>
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">PDF & Resim OCR</a></li>
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">LLM Akıllı Kategorizasyon</a></li>
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">Logo / Mikro / Zirve Entegrasyon</a></li>
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">KDV Raporu & Beyanname Hazırlık</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Paketler & Fiyatlar</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#pricing" className="hover:text-cyan-400 transition-colors">Başlangıç Paketi (129 TL)</a></li>
              <li><a href="#pricing" className="hover:text-cyan-400 transition-colors">Profesyonel Paket (349 TL)</a></li>
              <li><a href="#pricing" className="hover:text-cyan-400 transition-colors">Kurumsal Paket (699 TL)</a></li>
              <li><a href="#pricing" className="hover:text-cyan-400 transition-colors">Özel Kurumsal Çözümler</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Yasal & İletişim</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Kullanım Koşulları</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Gizlilik & KVKK Politikası</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Bilgi Güvenliği Politikası</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Destek: destek@faturaai.com</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 FaturaAI Teknolojileri A.Ş. Tüm hakları saklıdır.</p>
          <p className="flex items-center gap-1">
            Türkiye'deki KOBİ'ler için <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> ile tasarlandı.
          </p>
        </div>
      </div>
    </footer>
  );
}

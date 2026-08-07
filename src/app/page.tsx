import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import {
  Sparkles,
  Zap,
  CheckCircle2,
  ArrowRight,
  FileCheck,
  BrainCircuit,
  Boxes,
  ShieldCheck,
  TrendingUp,
  FileText,
  Clock,
  Check,
  ChevronRight
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden border-b border-slate-900">
        
        {/* Glow background effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-cyan-500/20 to-purple-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-8 shadow-xl">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Türkiye’nin İlk Yapay Zeka Destekli e-Fatura Otomasyonu</span>
            <ChevronRight className="w-3.5 h-3.5 opacity-70" />
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
            KOBİ'ler için fatura işlemlerini saniyeler içinde otomatikleştirin,{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
              işinize odaklanın.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            Yapay zeka destekli platformumuzla e-Faturalarınızı ve giderlerinizi zahmetsizce yönetin, muhasebe yükünüzü hafifletin, böylece daha stratejik kararlar alabilirsiniz.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard/invoices/upload"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-xl shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
            >
              <span>Hemen Ücretsiz Deneyin!</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a
              href="#demo"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-semibold text-slate-200 glass-panel hover:bg-slate-900 border border-slate-800 transition-all flex items-center justify-center gap-2"
            >
              <FileText className="w-5 h-5 text-indigo-400" />
              <span>Canlı Demyi İnceleyin</span>
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Kredi Kartı Gerekmez</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>UBL-TR e-Fatura XML %100 Uyumlu</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Logo, Mikro & Zirve Entegre</span>
            </div>
          </div>

          {/* Product Interactive Preview Box */}
          <div id="demo" className="mt-16 max-w-5xl mx-auto glass-panel p-4 sm:p-6 rounded-3xl border border-slate-800 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 font-mono text-slate-300">fatura-ai-dashboard-v1.4.xml</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-700/40 text-emerald-400 text-[11px] font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> AI Güven Puanı: %98.4
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Tespit Edilen Fatura No</span>
                <p className="text-sm font-bold text-white font-mono">GIB2026000004812</p>
                <div className="mt-3 pt-2 border-t border-slate-800 text-xs text-slate-400 flex justify-between">
                  <span>Tarih: 05.08.2026</span>
                  <span className="text-cyan-400 font-semibold">e-Fatura XML</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Satıcı & VKN</span>
                <p className="text-sm font-bold text-white truncate">Google Cloud EMEA Limited</p>
                <div className="mt-3 pt-2 border-t border-slate-800 text-xs text-slate-400 flex justify-between">
                  <span>VKN: 9840112845</span>
                  <span className="text-slate-300">İstanbul VD.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">AI Gider Kategorisi</span>
                <p className="text-sm font-bold text-indigo-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-400" />
                  Yazılım & Bilişim (770.03)
                </p>
                <div className="mt-3 pt-2 border-t border-slate-800 text-xs text-slate-400 flex justify-between font-mono">
                  <span>Matrah: 5.241,67 ₺</span>
                  <span className="text-emerald-400 font-bold">Toplam: 6.290,00 ₺</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-28 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">
              Yapay Zeka Destekli Özellikler
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Muhasebe ve Fatura Süreçlerinde 10 Kat Daha Hızlı Operasyon
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="glass-panel p-8 rounded-3xl glass-panel-hover flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6">
                  <FileCheck className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  1. Akıllı Fatura Ayrıştırma ile Zamandan Tasarruf Edin
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Yüklediğiniz her tür faturayı (PDF, JPG, PNG, e-Fatura XML) gelişmiş OCR ve yapay zeka teknolojimizle anında tarar, tüm önemli verileri (fatura numarası, tarihi, toplam tutar, satıcı adı, KDV detayları) otomatik olarak ayıklayarak manuel veri girişine harcadığınız sıkıcı ve zaman alıcı saatleri ortadan kaldırır, size gerçek işinize ayıracak değerli zaman kazandırır.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs text-cyan-400 font-semibold flex items-center gap-1">
                <span>PDF, PNG, JPG & XML Desteği</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="glass-panel p-8 rounded-3xl glass-panel-hover flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6">
                  <BrainCircuit className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  2. Otomatik Gider Kategorizasyonu ile Finansal Netliğe Ulaşın
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Gelişmiş dil modellerimiz (LLM) sayesinde faturalarınızdaki ürün ve hizmet açıklamalarını derinlemesine analiz ederek giderlerinizi doğru ve tutarlı kategorilere otomatik olarak atar; böylece finansal tablolarınızı düzenlemek için harcadığınız zamanı minimuma indirir, işletmenizin harcama alışkanlıkları hakkında net bir görüş sunar ve daha bilinçli finansal kararlar almanıza yardımcı olur.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs text-indigo-400 font-semibold flex items-center gap-1">
                <span>LLM Güven Puanlaması</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="glass-panel p-8 rounded-3xl glass-panel-hover flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-6">
                  <Boxes className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  3. Popüler Muhasebe Entegrasyonları ile Sorunsuz İş Akışı
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Türkiye'de yaygın olarak kullanılan muhasebe yazılımları (Logo, Mikro, Zirve ve daha fazlası) ile sorunsuz entegrasyon sağlayarak ayrıştırılan ve kategorize edilen tüm fatura verilerinizi tek tıkla mevcut muhasebe sisteminize güvenli bir şekilde aktarır, veri tutarsızlıklarını önler, manuel aktarım hatalarını ortadan kaldırır ve muhasebe süreçlerinizi modern, dijital bir seviyeye taşır.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs text-teal-400 font-semibold flex items-center gap-1">
                <span>Logo, Mikro, Zirve API Hazır</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-28 bg-slate-900/60 relative border-t border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">
              Şeffaf Fiyatlandırma
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              İşletmenizin Ölçeğine Uygun Esnek Paketler
            </p>
            <p className="mt-3 text-slate-400 text-sm">
              Gizli ücret yok. İstediğiniz zaman paketinizi değiştirebilir veya iptal edebilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            
            {/* Plan 1: Başlangıç */}
            <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between border border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Başlangıç Paketi</h3>
                <p className="text-xs text-slate-400 mb-6">
                  Yeni kurulan mikro işletmeler ve serbest meslek sahipleri için ideal başlangıç.
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold text-white">129 TL</span>
                  <span className="text-xs text-slate-400"> / ay (KDV Dahil)</span>
                  <span className="block text-[11px] text-slate-400 mt-1">~ 4 USD</span>
                </div>
                
                <ul className="space-y-3.5 text-xs text-slate-300 mb-8">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Ayda <b>50 adede kadar fatura</b> (PDF, resim, e-fatura XML) otomatik işleme.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Fatura bilgileri (tarih, tutar, satıcı) hızlıca ayrıştırma ve temel kategorizasyon.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Güvenli bulut depolama ve kolay listeleme arayüzü.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Tek kullanıcı erişimi.</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard/invoices/upload"
                className="w-full py-3 px-4 rounded-xl text-xs font-bold text-center text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                Başlangıç Paketini Seç
              </Link>
            </div>

            {/* Plan 2: Profesyonel (Featured) */}
            <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20 relative bg-gradient-to-b from-indigo-950/40 via-slate-900 to-slate-950">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-[11px] font-bold tracking-wider uppercase shadow-lg">
                En Çok Tercih Edilen
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-2">Profesyonel Paket</h3>
                <p className="text-xs text-slate-300 mb-6">
                  Orta düzeyde fatura hacmine sahip, operasyonel verimlilik arayan KOBİ'ler.
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold text-cyan-300">349 TL</span>
                  <span className="text-xs text-slate-400"> / ay (KDV Dahil)</span>
                  <span className="block text-[11px] text-slate-400 mt-1">~ 12 USD</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-200 mb-8">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Ayda <b>300 adede kadar fatura</b> akıllı OCR ve LLM ayrıştırma.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Yapay zeka destekli otomatik kategorizasyon & güven puanı.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>E-posta adresine gönderilen faturaları otomatik alma.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Gider dağılımı & finansal raporlama araçları.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>3 Kullanıcı erişimi & özel gider kategorileri.</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard/invoices/upload"
                className="w-full py-3.5 px-4 rounded-xl text-xs font-bold text-center text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-lg shadow-cyan-500/25 transition-all"
              >
                Profesyonel Paketi Başlat
              </Link>
            </div>

            {/* Plan 3: Kurumsal */}
            <div className="glass-panel p-8 rounded-3xl flex flex-col justify-between border border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Kurumsal Paket</h3>
                <p className="text-xs text-slate-400 mb-6">
                  Yüksek hacimli fatura işleyen ve kapsamlı entegrasyon arayan büyük işletmeler.
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold text-white">699 TL</span>
                  <span className="text-xs text-slate-400"> / ay (KDV Dahil)</span>
                  <span className="block text-[11px] text-slate-400 mt-1">~ 24 USD</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-300 mb-8">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><b>Sınırsız sayıda fatura</b> işleme kapasitesi.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><b>Logo, Mikro, Zirve API</b> ile çift yönlü entegrasyon.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Satır bazında ürün/hizmet kalemleri, birim fiyat ve KDV detayı.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Sınırsız kullanıcı erişimi & gelişmiş rol yönetimi.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Öncelikli 7/24 müşteri desteği ve SLA garantisi.</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard/invoices/upload"
                className="w-full py-3 px-4 rounded-xl text-xs font-bold text-center text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                Kurumsal Paket İletişim
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white">Sıkça Sorulan Sorular</h2>
          </div>

          <div className="space-y-4">
            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-base font-semibold text-white mb-2">e-Fatura XML yüklemeleri için ücret öder miyim?</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tüm paketlerimiz e-Fatura UBL-TR XML ayrıştırma desteğini içerir. GİB formatındaki faturalar %98+ doğruluk oranı ile anında ayrıştırılır.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-base font-semibold text-white mb-2">Logo, Mikro ve Zirve entegrasyonu nasıl çalışıyor?</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Kurumsal paketimizde sunulan API modülü sayesinde platformumuzda onaylanan faturalar tek tıkla mevcut muhasebe veritabanınıza (SQL/REST API) aktarılır.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-base font-semibold text-white mb-2">Verilerimin güvenliği nasıl sağlanıyor?</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tüm verileriniz 256-bit SSL/TLS ile şifrelenir ve Türkiye lokasyonlu KVKK uyumlu güvenli bulut sunucularımızda saklanır.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

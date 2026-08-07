'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getStoredIntegrations, saveIntegrations } from '@/lib/mock-data';
import { AccountingIntegration } from '@/lib/types';
import {
  Building2,
  Mail,
  CheckCircle2,
  RefreshCcw,
  Zap,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Check,
  Settings2
} from 'lucide-react';

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<AccountingIntegration[]>([]);
  const [inboxEmail, setInboxEmail] = useState('fatura@atlas.faturaai.com');
  const [autoProcessEmail, setAutoProcessEmail] = useState(true);
  const [activeModal, setActiveModal] = useState<AccountingIntegration | null>(null);
  const [isSavedSuccess, setIsSavedSuccess] = useState(false);

  useEffect(() => {
    setIntegrations(getStoredIntegrations());
  }, []);

  const handleToggleConnect = (id: string) => {
    const updated = integrations.map((int) => {
      if (int.id === id) {
        return {
          ...int,
          connected: !int.connected,
          last_sync_at: !int.connected ? new Date().toISOString() : undefined
        };
      }
      return int;
    });

    setIntegrations(updated);
    saveIntegrations(updated);
  };

  const handleSaveModalSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModal) return;

    const updated = integrations.map((int) => (int.id === activeModal.id ? activeModal : int));
    setIntegrations(updated);
    saveIntegrations(updated);
    setActiveModal(null);

    setIsSavedSuccess(true);
    setTimeout(() => setIsSavedSuccess(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto">
          
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Muhasebe Entegrasyonları & E-Posta Kutusu
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Logo, Mikro, Zirve ve özel e-posta ile otomatik fatura aktarım ayarlarınızı yönetin
            </p>
          </div>

          {/* Section 1: Email-to-Invoice Feature Box */}
          <div className="glass-panel p-6 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-950 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span>E-Posta ile Otomatik Fatura Yükleme</span>
                    <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 text-[10px] border border-cyan-800">
                      Aktif
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Tedarikçilerinizin bu e-posta adresine attığı faturalar (PDF/JPG) otomatik taranır.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-300 font-mono bg-slate-950 px-3 py-2 rounded-xl border border-slate-800">
                  {inboxEmail}
                </span>
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(inboxEmail)}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-cyan-300 transition-colors"
                >
                  Kopyala
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoProcessEmail}
                  onChange={(e) => setAutoProcessEmail(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-900 text-cyan-500"
                />
                <span>Gelen faturaları anında AI OCR ile işleyip incelemeye al</span>
              </label>

              <span className="text-slate-400 text-[11px]">
                Son e-posta senkronizasyonu: Bugün 14:10
              </span>
            </div>
          </div>

          {/* Section 2: ERP Software Integration Cards */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-cyan-400" />
              <span>Türkiye ERP & Muhasebe Yazılımları API Entegrasyonları</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {integrations.map((int) => (
                <div
                  key={int.id}
                  className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-extrabold text-cyan-400 text-sm">
                          {int.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white">{int.name}</h4>
                          <span className="text-xs text-slate-400">Çift Yönlü API Aktarımı</span>
                        </div>
                      </div>

                      {int.connected ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800/50 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Bağlı
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900 text-slate-400 border border-slate-800">
                          Bağlı Değil
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      Onaylanan e-Fatura ve gider kayıtlarını seçilen tekdüzen hesap kodlarıyla doğrudan <b>{int.name}</b> sisteminize aktarın.
                    </p>

                    {int.connected && int.last_sync_at && (
                      <div className="mt-3 text-[11px] font-mono text-cyan-400">
                        Son Senkronizasyon: {new Date(int.last_sync_at).toLocaleString('tr-TR')}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveModal(int)}
                      className="text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <Settings2 className="w-3.5 h-3.5" />
                      <span>API Ayarları</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleConnect(int.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        int.connected
                          ? 'bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800/50'
                          : 'bg-gradient-to-r from-cyan-400 to-blue-400 text-slate-950 font-bold hover:from-cyan-300'
                      }`}
                    >
                      {int.connected ? 'Bağlantıyı Kes' : 'Hemen Bağlan'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal for API Config */}
          {activeModal && (
            <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="w-full max-w-lg glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <h3 className="text-base font-bold text-white">{activeModal.name} API Ayarları</h3>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="text-slate-400 hover:text-white text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSaveModalSettings} className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-300 block mb-1">API Key / Gizli Anahtar</label>
                    <input
                      type="password"
                      value={activeModal.api_key || 'sk_live_logo_2026_x894'}
                      onChange={(e) => setActiveModal({ ...activeModal, api_key: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Firma / Dönem Kodu</label>
                    <input
                      type="text"
                      value={activeModal.company_code || '01.001'}
                      onChange={(e) => setActiveModal({ ...activeModal, company_code: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="pt-3 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="px-4 py-2 rounded-xl text-slate-300 bg-slate-900 border border-slate-800"
                    >
                      İptal
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl text-slate-950 font-bold bg-cyan-400 hover:bg-cyan-300"
                    >
                      Ayarları Kaydet
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

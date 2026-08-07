'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getStoredBusiness, saveBusiness } from '@/lib/mock-data';
import { Business } from '@/lib/types';
import { Settings, Building, Save, Check, Zap, Users, ShieldCheck } from 'lucide-react';

export default function SettingsPage() {
  const [business, setBusiness] = useState<Business | null>(null);
  const [isSavedSuccess, setIsSavedSuccess] = useState(false);

  useEffect(() => {
    setBusiness(getStoredBusiness());
  }, []);

  if (!business) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveBusiness(business);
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
              İşletme Profil & Hesap Ayarları
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Vergi kimlik bilgileri, abonelik planı ve kullanıcı erişim yetkilerini yapılandırın
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left: Business Info Form */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Building className="w-5 h-5 text-cyan-400" />
                  <span>Resmi İşletme ve Vergi Bilgileri</span>
                </h3>

                <form onSubmit={handleSave} className="space-y-4 text-xs">
                  <div>
                    <label className="text-slate-300 block mb-1.5 font-semibold">Şirket / İşletme Resmi Unvanı</label>
                    <input
                      type="text"
                      required
                      value={business.name}
                      onChange={(e) => setBusiness({ ...business, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-300 block mb-1.5 font-semibold">Vergi Kimlik No (VKN / TCKN)</label>
                      <input
                        type="text"
                        value={business.tax_id || ''}
                        onChange={(e) => setBusiness({ ...business, tax_id: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 font-mono focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <label className="text-slate-300 block mb-1.5 font-semibold">Vergi Dairesi</label>
                      <input
                        type="text"
                        value={business.tax_office || ''}
                        onChange={(e) => setBusiness({ ...business, tax_office: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1.5 font-semibold">Şirket Adresi</label>
                    <textarea
                      rows={3}
                      value={business.address || ''}
                      onChange={(e) => setBusiness({ ...business, address: e.target.value })}
                      className="w-full p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    {isSavedSuccess ? (
                      <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                        <Check className="w-4 h-4" /> Ayarlar Başarıyla Kaydedildi
                      </span>
                    ) : <div />}

                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Değişiklikleri Kaydet</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Team Members / Roles */}
              <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-400" />
                  <span>Kullanıcı Rolleri ve Erişimi</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white block">Canberk Engin (Yönetici)</span>
                      <span className="text-slate-400 text-[11px]">canberk@atlas.com.tr</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 text-[10px] font-bold border border-indigo-800">
                      İşletme Sahibi
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white block">SMMM Mehmet Bey (Mali Müşavir)</span>
                      <span className="text-slate-400 text-[11px]">muhasebe@zirve-smmm.com</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 text-[10px] font-bold border border-emerald-800">
                      Mali Müşavir (Read-Only)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Active Subscription Details Card */}
            <div className="space-y-6 lg:col-span-1">
              <div className="glass-panel p-6 rounded-2xl border border-indigo-500/40 bg-gradient-to-b from-indigo-950/40 via-slate-900 to-slate-950 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Aktif Paketiniz</span>
                  <span className="px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 text-[11px] font-bold border border-cyan-800 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> Profesyonel
                  </span>
                </div>

                <div>
                  <span className="text-3xl font-extrabold text-white">349 TL</span>
                  <span className="text-xs text-slate-400"> / ay (KDV Dahil)</span>
                </div>

                <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Fatura İşleme Kullanımı:</span>
                    <span className="font-bold text-cyan-400">42 / 300 Fatura</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full bg-cyan-400 rounded-full w-[14%]" />
                  </div>
                </div>

                <div className="pt-2 text-xs text-slate-400 space-y-1">
                  <div>Yenilenme Tarihi: <b>07.09.2026</b></div>
                  <div>Otomatik Ödeme: <b>Garanti BBVA **** 4812</b></div>
                </div>

                <button
                  type="button"
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 transition-all"
                >
                  Kurumsal Pakete Yükselt
                </button>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

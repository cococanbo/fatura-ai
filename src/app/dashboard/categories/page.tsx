'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getStoredCategories, saveCategories } from '@/lib/mock-data';
import { Category } from '@/lib/types';
import { Tags, Plus, ShieldCheck, Trash2, Edit, Sparkles, Check } from 'lucide-react';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCatName, setNewCatName] = useState('');
  const [newCatCode, setNewCatCode] = useState('770.');
  const [isSavedSuccess, setIsSavedSuccess] = useState(false);

  useEffect(() => {
    setCategories(getStoredCategories());
  }, []);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const newCategory: Category = {
      id: `cat-custom-${Date.now()}`,
      name: newCatName.trim(),
      code: newCatCode.trim(),
      color: 'cyan',
      is_system_default: false,
      created_at: new Date().toISOString()
    };

    const updated = [...categories, newCategory];
    setCategories(updated);
    saveCategories(updated);
    setNewCatName('');
    setNewCatCode('770.');

    setIsSavedSuccess(true);
    setTimeout(() => setIsSavedSuccess(false), 2500);
  };

  const handleDeleteCategory = (id: string) => {
    const updated = categories.filter((c) => c.id !== id);
    setCategories(updated);
    saveCategories(updated);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Gider Kategorileri & AI Kuralları
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Önceden tanımlı veya işletmenize özel gider hesap planı kategorilerini yönetin
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left: Add New Custom Category Form */}
            <div className="lg:col-span-1">
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-cyan-400" />
                  <span>Yeni Özel Kategori Ekle</span>
                </h3>

                <form onSubmit={handleAddCategory} className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-300 block mb-1">Kategori Adı</label>
                    <input
                      type="text"
                      required
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="Örn: Reklam & Pazarlama"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Tekdüzen Hesap Kodu (Opsiyonel)</label>
                    <input
                      type="text"
                      value={newCatCode}
                      onChange={(e) => setNewCatCode(e.target.value)}
                      placeholder="770.07"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 transition-all flex items-center justify-center gap-2 mt-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Kategoriyi Kaydet</span>
                  </button>

                  {isSavedSuccess && (
                    <span className="text-[11px] text-emerald-400 font-medium flex items-center justify-center gap-1 pt-1">
                      <Check className="w-3.5 h-3.5" /> Kategori Başarıyla Eklendi
                    </span>
                  )}
                </form>

                <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                  <span className="text-cyan-400 font-semibold flex items-center gap-1 mb-1">
                    <Sparkles className="w-3.5 h-3.5" /> Otomatik AI Öğrenme:
                  </span>
                  Eklenecek yeni kategoriler, LLM ayrıştırma motoru tarafından fatura açıklamalarında otomatik olarak algılanır.
                </div>
              </div>
            </div>

            {/* Right: Categories Datatable */}
            <div className="lg:col-span-2">
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Tags className="w-4 h-4 text-cyan-400" />
                  <span>Tanımlı Kategori Listesi ({categories.length})</span>
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase">
                        <th className="py-2.5 px-3">Hesap Kodu</th>
                        <th className="py-2.5 px-3">Kategori Adı</th>
                        <th className="py-2.5 px-3 text-center">Tip</th>
                        <th className="py-2.5 px-3 text-right">İşlem</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-medium">
                      {categories.map((cat) => (
                        <tr key={cat.id} className="hover:bg-slate-900/50 transition-colors">
                          <td className="py-3 px-3 font-mono font-bold text-cyan-400">
                            {cat.code || '770.99'}
                          </td>

                          <td className="py-3 px-3 text-white font-semibold flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-indigo-400" />
                            {cat.name}
                          </td>

                          <td className="py-3 px-3 text-center">
                            {cat.is_system_default ? (
                              <span className="px-2 py-0.5 rounded text-[10px] bg-slate-900 text-slate-400 border border-slate-800">
                                Varsayılan Sistem
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800/40">
                                Özel Kategori
                              </span>
                            )}
                          </td>

                          <td className="py-3 px-3 text-right">
                            {!cat.is_system_default && (
                              <button
                                type="button"
                                onClick={() => handleDeleteCategory(cat.id)}
                                className="p-1 rounded text-slate-500 hover:text-rose-400 transition-colors"
                                title="Sil"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { getStoredInvoices, saveInvoices } from '@/lib/mock-data';
import { Invoice } from '@/lib/types';
import {
  UploadCloud,
  FileCode,
  FileImage,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Eye,
  ShieldCheck
} from 'lucide-react';

export default function InvoiceUploadPage() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressStep, setProgressStep] = useState('');
  const [parsedInvoice, setParsedInvoice] = useState<Invoice | null>(null);

  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    setProgressStep('Dosya okunuyor ve güvenli sunucuya yükleniyor...');

    const reader = new FileReader();
    reader.onload = async (e) => {
      const fileContent = e.target?.result as string;
      const fileName = file.name;
      const extension = fileName.split('.').pop()?.toLowerCase() || 'pdf';
      const fileType = extension === 'xml' ? 'xml' : extension === 'png' ? 'png' : extension === 'jpg' || extension === 'jpeg' ? 'jpg' : 'pdf';

      setTimeout(() => {
        setProgressStep('Tesseract OCR & XML şeması taranıyor...');
      }, 500);

      setTimeout(() => {
        setProgressStep('LLM Yapay Zeka ile alanlar ve KDV oranları ayrıştırılıyor...');
      }, 1000);

      try {
        const res = await fetch('/api/parse-invoice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileContent,
            fileName,
            fileType,
            businessId: 'biz-101'
          })
        });

        const data = await res.json();
        
        if (data.success && data.invoice) {
          const newInvoice: Invoice = {
            ...data.invoice,
            id: `inv-${Date.now()}`,
            business_id: 'biz-101',
            status: 'pending_review',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };

          const currentInvoices = getStoredInvoices();
          const updatedInvoices = [newInvoice, ...currentInvoices];
          saveInvoices(updatedInvoices);

          setParsedInvoice(newInvoice);
        }
      } catch (error) {
        console.error('Upload Error:', error);
      } finally {
        setIsProcessing(false);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Sample file triggers for instant test
  const triggerSampleXML = () => {
    const sampleXml = `<?xml version="1.0" encoding="UTF-8"?>
    <Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2">
      <cbc:ID>GIB2026000099124</cbc:ID>
      <cbc:IssueDate>2026-08-07</cbc:IssueDate>
      <cac:AccountingSupplierParty>
        <cac:Party>
          <cac:PartyName><cbc:Name>Logo Yazılım Sanayi ve Ticaret A.Ş.</cbc:Name></cac:PartyName>
          <cac:PartyIdentification><cbc:ID schemeID="VKN">6090014820</cbc:ID></cac:PartyIdentification>
        </cac:Party>
      </cac:AccountingSupplierParty>
      <cac:LegalMonetaryTotal>
        <cbc:LineExtensionAmount currencyID="TRY">4500.00</cbc:LineExtensionAmount>
        <cbc:TaxExclusiveAmount currencyID="TRY">4500.00</cbc:TaxExclusiveAmount>
        <cbc:PayableAmount currencyID="TRY">5400.00</cbc:PayableAmount>
      </cac:LegalMonetaryTotal>
      <cac:TaxTotal>
        <cbc:TaxAmount currencyID="TRY">900.00</cbc:TaxAmount>
      </cac:TaxTotal>
      <cac:InvoiceLine>
        <cbc:InvoicedQuantity unitCode="C62">1</cbc:InvoicedQuantity>
        <cbc:LineExtensionAmount currencyID="TRY">4500.00</cbc:LineExtensionAmount>
        <cac:Item><cbc:Name>Logo Tiger 3 ERP Bulut Lisans Yenileme Paket Bedeli</cbc:Name></cac:Item>
        <cac:Price><cbc:PriceAmount currencyID="TRY">4500.00</cbc:PriceAmount></cac:Price>
      </cac:InvoiceLine>
    </Invoice>`;

    const blob = new Blob([sampleXml], { type: 'text/xml' });
    const file = new File([blob], 'GIB2026000099124_LogoYazilim.xml', { type: 'text/xml' });
    handleFileUpload(file);
  };

  const triggerSamplePDF = () => {
    const blob = new Blob(['Sample PDF Invoice Content'], { type: 'application/pdf' });
    const file = new File([blob], 'Fatura_Shell_Petrol_Aug2026.pdf', { type: 'application/pdf' });
    handleFileUpload(file);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto">
          
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Fatura Yükle & Ayrıştır (OCR + LLM)
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              PDF, JPG, PNG veya GİB e-Fatura XML belgelerinizi sürükleyip bırakın
            </p>
          </div>

          {!parsedInvoice ? (
            <div className="space-y-6">
              
              {/* Dropzone Container */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className={`glass-panel p-10 sm:p-14 rounded-3xl border-2 border-dashed transition-all text-center relative overflow-hidden ${
                  isProcessing
                    ? 'border-cyan-500 bg-indigo-950/20'
                    : 'border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/50'
                }`}
              >
                {isProcessing ? (
                  <div className="flex flex-col items-center justify-center space-y-4 py-8">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full border-4 border-cyan-500/30 border-t-cyan-400 animate-spin" />
                      <Sparkles className="w-6 h-6 text-cyan-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Faturanız İşleniyor...</h3>
                    <p className="text-xs text-cyan-400 font-mono animate-pulse">{progressStep}</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600/30 to-cyan-500/30 border border-cyan-500/40 flex items-center justify-center text-cyan-400 mx-auto">
                      <UploadCloud className="w-8 h-8" />
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        Fatura dosyanızı buraya sürükleyin veya dosya seçin
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Desteklenen formatlar: <b>PDF, PNG, JPG, JPEG, XML (UBL-TR e-Fatura)</b>
                      </p>
                    </div>

                    <label className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 cursor-pointer shadow-lg shadow-cyan-500/20 transition-all">
                      <UploadCloud className="w-4 h-4" />
                      <span>Bilgisayardan Dosya Seç</span>
                      <input
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.xml"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleFileUpload(e.target.files[0]);
                          }
                        }}
                      />
                    </label>

                    <div className="flex items-center justify-center gap-6 text-[11px] text-slate-400 pt-4 border-t border-slate-800/80">
                      <span className="flex items-center gap-1.5">
                        <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                        e-Fatura XML %100 Doğruluk
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FileImage className="w-3.5 h-3.5 text-indigo-400" />
                        PDF / Resim Tesseract OCR
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Sample Files Test Trigger Box */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-800/80 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Tek Tıkla Örnek Fatura Yükleyip Test Edin:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={triggerSampleXML}
                    className="p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-left text-xs transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <span className="font-bold text-cyan-300 block">Örnek e-Fatura XML</span>
                      <span className="text-[11px] text-slate-400">Logo Yazılım Lisans Faturası</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={triggerSamplePDF}
                    className="p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-left text-xs transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <span className="font-bold text-indigo-300 block">Örnek PDF Fatura</span>
                      <span className="text-[11px] text-slate-400">Shell Akaryakıt Gider Faturası</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </div>
          ) : (
            
            /* Success Result Preview Card */
            <div className="glass-panel p-6 rounded-3xl border border-emerald-500/40 space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Fatura Başarıyla Ayrıştırıldı!</h3>
                    <p className="text-xs text-slate-400">AI ve OCR tarafından tüm veriler otomatik olarak çıkarıldı.</p>
                  </div>
                </div>

                <div className="px-3 py-1.5 rounded-full bg-indigo-950 border border-indigo-700/50 text-indigo-300 text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Güven Puanı: %{parsedInvoice.llm_categorization_score}</span>
                </div>
              </div>

              {/* Extracted Details Overview Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 block mb-1">Fatura Numarası</span>
                  <span className="font-bold text-white font-mono text-sm">{parsedInvoice.invoice_number}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 block mb-1">Satıcı Firma</span>
                  <span className="font-bold text-white text-sm truncate block">{parsedInvoice.vendor_name}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 block mb-1">AI Kategori Önerisi</span>
                  <span className="font-bold text-cyan-300 text-sm">{parsedInvoice.category_name}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 block mb-1">Toplam Tutar</span>
                  <span className="font-bold text-emerald-400 font-mono text-base">
                    {parsedInvoice.total_amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setParsedInvoice(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Başka Fatura Yükle</span>
                </button>

                <button
                  type="button"
                  onClick={() => router.push(`/dashboard/invoices/${parsedInvoice.id}`)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>Faturayı İncele ve Düzenle</span>
                </button>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Search, Loader2 } from 'lucide-react';
import { Header } from '@/components/certificate/Header';
import { StatusBanner } from '@/components/certificate/StatusBanner';
import { PatientInfo } from '@/components/certificate/PatientInfo';
import { MedicalNotes } from '@/components/certificate/MedicalNotes';
import { DoctorInfo } from '@/components/certificate/DoctorInfo';
import { Footer } from '@/components/certificate/Footer';
import { getCertificateById, MedicalCertificate } from '@/lib/mock-db';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function VerificationPage() {
  const [searchId, setSearchId] = useState('HDC-2026-02-28-GP');
  const [certificate, setCertificate] = useState<MedicalCertificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Simulate initial fetch
    handleSearch();
  }, []);

  const handleSearch = () => {
    setLoading(true);
    setError(false);
    setTimeout(() => {
      const data = getCertificateById(searchId);
      if (data) {
        setCertificate(data);
      } else {
        setCertificate(null);
        setError(true);
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-10 px-4">
      
      {/* Search Bar - Maintainable separate data access */}
      <div className="max-w-2xl w-full mb-8 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            className="pl-10 h-11 bg-white shadow-sm" 
            placeholder="Masukkan No. Sertifikat (Contoh: HDC-2026-02-28-GP)"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <Button onClick={handleSearch} disabled={loading} className="h-11 px-6">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verifikasi"}
        </Button>
      </div>

      {/* Main Container */}
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300">
        
        <Header />

        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-sm text-gray-500 font-medium">Memverifikasi Dokumen...</p>
          </div>
        ) : certificate ? (
          <>
            <StatusBanner status={certificate.status} />

            <div className="p-6 space-y-8">
              <PatientInfo data={certificate.patient} />
              <MedicalNotes data={certificate.note} />
              <DoctorInfo data={certificate.doctor} />
            </div>

            <Footer />
          </>
        ) : error ? (
          <div className="p-20 text-center">
            <div className="bg-red-50 text-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8 opacity-50" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Sertifikat Tidak Ditemukan</h3>
            <p className="text-gray-500 text-sm mt-2">Pastikan nomor sertifikat yang Anda masukkan sudah benar dan sesuai.</p>
          </div>
        ) : null}
      </div>

      {/* Security Badge Bottom */}
      <div className="mt-6 flex items-center gap-2 text-gray-400 text-xs animate-fade-in">
        <ShieldCheck className="w-4 h-4" />
        <span>Data dilindungi enkripsi end-to-end</span>
      </div>
    </div>
  );
}

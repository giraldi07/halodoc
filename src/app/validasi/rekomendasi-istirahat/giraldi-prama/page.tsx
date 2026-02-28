
"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { Header } from '@/components/certificate/Header';
import { StatusBanner } from '@/components/certificate/StatusBanner';
import { PatientInfo } from '@/components/certificate/PatientInfo';
import { MedicalNotes } from '@/components/certificate/MedicalNotes';
import { DoctorInfo } from '@/components/certificate/DoctorInfo';
import { Footer } from '@/components/certificate/Footer';
import { getCertificateById, MedicalCertificate } from '@/lib/mock-db';

export default function GiraldiVerificationPage() {
  const [certificate, setCertificate] = useState<MedicalCertificate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Memuat data sertifikat Giraldi secara otomatis berdasarkan ID yang ada di mock-db
    const data = getCertificateById('HDC-2026-02-28-GP');
    const timer = setTimeout(() => {
      setCertificate(data);
      setLoading(false);
    }, 1200); // Simulasi proses verifikasi keamanan

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-10 px-4">
      
      {/* Container Utama */}
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300">
        
        <Header />

        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-sm text-gray-500 font-medium">Memverifikasi Keaslian Dokumen...</p>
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
        ) : (
          <div className="p-20 text-center">
            <div className="bg-red-50 text-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8 opacity-50" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Sertifikat Tidak Valid</h3>
            <p className="text-gray-500 text-sm mt-2">Dokumen tidak ditemukan dalam sistem kami.</p>
          </div>
        )}
      </div>

      {/* Badge Keamanan */}
      <div className="mt-6 flex items-center gap-2 text-gray-400 text-xs animate-fade-in">
        <ShieldCheck className="w-4 h-4" />
        <span>Sistem Verifikasi Digital Halodoc - Terenkripsi</span>
      </div>
    </div>
  );
}

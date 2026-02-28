import React from 'react';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatusBannerProps {
  status: 'verified' | 'pending' | 'invalid';
}

export function StatusBanner({ status }: StatusBannerProps) {
  const configs = {
    verified: {
      container: "bg-emerald-50 border-emerald-100",
      icon: <CheckCircle2 className="text-white w-6 h-6" />,
      iconBg: "bg-emerald-500",
      title: "Dokumen Sah & Terverifikasi",
      description: "Surat Keterangan Sakit ini diterbitkan secara resmi melalui platform Halodoc dan tercatat dalam sistem kami.",
      titleColor: "text-emerald-800",
      descColor: "text-emerald-600"
    },
    pending: {
      container: "bg-amber-50 border-amber-100",
      icon: <Clock className="text-white w-6 h-6" />,
      iconBg: "bg-amber-500",
      title: "Menunggu Verifikasi",
      description: "Dokumen ini sedang dalam proses verifikasi sistem. Harap periksa kembali nanti.",
      titleColor: "text-amber-800",
      descColor: "text-amber-600"
    },
    invalid: {
      container: "bg-red-50 border-red-100",
      icon: <AlertCircle className="text-white w-6 h-6" />,
      iconBg: "bg-red-500",
      title: "Dokumen Tidak Valid",
      description: "Dokumen ini tidak ditemukan dalam sistem kami atau telah kedaluwarsa.",
      titleColor: "text-red-800",
      descColor: "text-red-600"
    }
  };

  const config = configs[status];

  return (
    <div className={cn("border-b px-6 py-4 flex items-start sm:items-center gap-4 transition-all duration-500 animate-fade-in", config.container)}>
      <div className={cn("rounded-full p-2 flex-shrink-0", config.iconBg)}>
        {config.icon}
      </div>
      <div>
        <h2 className={cn("font-bold text-lg", config.titleColor)}>{config.title}</h2>
        <p className={cn("text-sm mt-0.5", config.descColor)}>{config.description}</p>
      </div>
    </div>
  );
}

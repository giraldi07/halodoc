import React from 'react';
import { Phone } from 'lucide-react';

export function Footer() {
  return (
    <div className="bg-gray-50 px-6 py-5 border-t border-gray-200 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4">
      <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
        Dokumen ini merupakan hasil pemeriksaan yang sah dan diunggah oleh penyedia layanan kesehatan melalui aplikasi Halodoc.
      </p>
      <div className="text-right">
        <p className="text-sm font-semibold text-gray-700 flex items-center justify-center sm:justify-end gap-1">
          <Phone className="w-3 h-3" /> +6221 3110 6999
        </p>
        <a href="https://www.halodoc.com" target="_blank" className="text-xs text-blue-600 hover:underline mt-1 block">www.halodoc.com</a>
      </div>
    </div>
  );
}

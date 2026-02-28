import React from 'react';
import { User } from 'lucide-react';

interface PatientInfoProps {
  data: {
    name: string;
    dob: string;
    gender: string;
    age: number;
  };
}

export function PatientInfo({ data }: PatientInfoProps) {
  return (
    <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
        <User className="w-4 h-4" /> Informasi Pasien
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
        <div>
          <p className="text-xs text-gray-500 mb-1">Nama Pasien</p>
          <p className="font-semibold text-gray-900 capitalize">{data.name}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Tanggal Lahir</p>
          <p className="font-semibold text-gray-900">{data.dob}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Jenis Kelamin</p>
          <p className="font-semibold text-gray-900">{data.gender}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Umur</p>
          <p className="font-semibold text-gray-900">{data.age} Tahun</p>
        </div>
      </div>
    </div>
  );
}

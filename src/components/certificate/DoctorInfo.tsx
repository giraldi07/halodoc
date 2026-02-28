import React from 'react';
import { Stethoscope, UserRound } from 'lucide-react';

interface DoctorInfoProps {
  data: {
    name: string;
    specialization: string;
    sip: string;
  };
}

export function DoctorInfo({ data }: DoctorInfoProps) {
  return (
    <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
        <Stethoscope className="w-4 h-4" /> Konsultasi Dengan
      </h3>
      <div className="flex items-center gap-4 border-l-4 border-halodoc-red pl-4">
        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
          <UserRound className="text-gray-400 w-6 h-6" />
        </div>
        <div>
          <p className="font-bold text-gray-900">{data.name}</p>
          <p className="text-sm text-gray-600">{data.specialization}</p>
          <p className="text-[10px] text-gray-400 mt-1 font-mono break-all">{data.sip}</p>
        </div>
      </div>
    </div>
  );
}

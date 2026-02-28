
import React from 'react';
import { Stethoscope, UserRound } from 'lucide-react';
import Image from 'next/image';

interface DoctorInfoProps {
  data: {
    name: string;
    specialization: string;
    sip: string;
    avatarUrl?: string;
  };
}

export function DoctorInfo({ data }: DoctorInfoProps) {
  return (
    <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
        <Stethoscope className="w-4 h-4" /> Konsultasi Dengan
      </h3>
      <div className="flex items-center gap-4 border-l-4 border-halodoc-red pl-4">
        <div className="relative w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden border border-gray-200">
          {data.avatarUrl ? (
            <Image 
              src={data.avatarUrl} 
              alt={data.name}
              fill
              className="object-cover"
              unoptimized
              data-ai-hint="doctor male"
            />
          ) : (
            <UserRound className="text-gray-400 w-8 h-8" />
          )}
        </div>
        <div>
          <p className="font-bold text-gray-900 leading-tight">{data.name}</p>
          <p className="text-sm text-gray-600">{data.specialization}</p>
          <p className="text-[10px] text-gray-400 mt-1 font-mono break-all leading-tight">{data.sip}</p>
        </div>
      </div>
    </div>
  );
}

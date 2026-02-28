
import React from 'react';
import Image from 'next/image';

export function Header() {
  return (
    <div className="bg-white px-6 py-4 border-b border-gray-100 flex justify-between items-center">
      <div className="relative w-32 h-8">
        <Image 
          src="/halodoc-seeklogo.svg" 
          alt="Halodoc" 
          fill 
          className="object-contain object-left"
          priority
          unoptimized
          data-ai-hint="medical logo"
        />
      </div>
      <div className="text-sm text-gray-500 font-medium">
        Portal Verifikasi Medis
      </div>
    </div>
  );
}

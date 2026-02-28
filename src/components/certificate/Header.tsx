import React from 'react';

export function Header() {
  return (
    <div className="bg-white px-6 py-4 border-b border-gray-100 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-halodoc-red rounded-full flex items-center justify-center text-white font-bold text-xl">
          +
        </div>
        <span className="text-2xl font-bold text-halodoc-red tracking-tight font-headline">halodoc</span>
      </div>
      <div className="text-sm text-gray-500 font-medium">
        Portal Verifikasi Medis
      </div>
    </div>
  );
}

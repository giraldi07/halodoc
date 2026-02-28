"use client";

import React, { useState } from 'react';
import { FileText, BedDouble, Sparkles, Loader2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { summarizeMedicalNote } from '@/ai/flows/summarize-medical-note';
import { explainMedicalTerm } from '@/ai/flows/explain-medical-term-flow';

interface MedicalNotesProps {
  data: {
    issuedDate: string;
    diagnosis: string;
    startDate: string;
    endDate: string;
  };
}

export function MedicalNotes({ data }: MedicalNotesProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [loadingExplain, setLoadingExplain] = useState(false);

  const handleSummarize = async () => {
    setLoadingSummary(true);
    try {
      const result = await summarizeMedicalNote({
        medicalNote: data.diagnosis,
        diagnosis: "Diagnosa Umum"
      });
      setSummary(result.summary);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingSummary(false);
    }
  };

  const handleExplain = async () => {
    setLoadingExplain(true);
    try {
      const result = await explainMedicalTerm({
        term: data.diagnosis.split('/')[0].trim(),
        context: data.diagnosis
      });
      setExplanation(result.explanation);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingExplain(false);
    }
  };

  return (
    <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
          <FileText className="w-4 h-4" /> Catatan Rekomendasi Dokter
        </h3>
        <div className="flex gap-2">
           <Button 
            variant="outline" 
            size="sm" 
            className="h-7 text-xs flex items-center gap-1 border-accent text-accent hover:bg-accent/5"
            onClick={handleExplain}
            disabled={loadingExplain}
          >
            {loadingExplain ? <Loader2 className="w-3 h-3 animate-spin" /> : <Info className="w-3 h-3" />}
            Jelaskan Istilah
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-7 text-xs flex items-center gap-1 border-primary text-primary hover:bg-primary/5"
            onClick={handleSummarize}
            disabled={loadingSummary}
          >
            {loadingSummary ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            Ringkas AI
          </Button>
        </div>
      </div>
      
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Tanggal Terbit</p>
          <p className="font-medium text-gray-900">{data.issuedDate}</p>
        </div>
        
        <div>
          <p className="text-xs text-gray-500 mb-1">Diagnosa / Gejala</p>
          <p className="text-gray-800 text-sm leading-relaxed">
            {data.diagnosis}
          </p>
        </div>

        {summary && (
          <div className="bg-primary/5 border border-primary/10 rounded-lg p-4 animate-fade-in">
            <p className="text-xs font-bold text-primary flex items-center gap-1 mb-2 uppercase">
              <Sparkles className="w-3 h-3" /> Ringkasan AI
            </p>
            <p className="text-sm text-gray-700 leading-relaxed italic">{summary}</p>
          </div>
        )}

        {explanation && (
          <div className="bg-accent/5 border border-accent/10 rounded-lg p-4 animate-fade-in">
            <p className="text-xs font-bold text-accent flex items-center gap-1 mb-2 uppercase">
              <Info className="w-3 h-3" /> Penjelasan Medis
            </p>
            <p className="text-sm text-gray-700 leading-relaxed italic">{explanation}</p>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-100 rounded p-4 flex items-start gap-3">
          <BedDouble className="text-blue-500 w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-blue-900">Rekomendasi Istirahat</p>
            <p className="text-blue-800 text-sm mt-1">
              <strong>{data.startDate}</strong> hingga <strong>{data.endDate}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

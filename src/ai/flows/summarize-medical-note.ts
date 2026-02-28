'use server';
/**
 * @fileOverview A Genkit flow for summarizing complex medical notes and doctor diagnoses into easily understandable language for general users.
 *
 * - summarizeMedicalNote - A function that handles the medical note summarization process.
 * - SummarizeMedicalNoteInput - The input type for the summarizeMedicalNote function.
 * - SummarizeMedicalNoteOutput - The return type for the summarizeMedicalNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMedicalNoteInputSchema = z.object({
  medicalNote: z.string().describe('The detailed medical note from the doctor, potentially containing complex medical terminology.'),
  diagnosis: z.string().describe("The doctor's diagnosis related to the patient's condition."),
});
export type SummarizeMedicalNoteInput = z.infer<typeof SummarizeMedicalNoteInputSchema>;

const SummarizeMedicalNoteOutputSchema = z.object({
  summary: z.string().describe('A concise, easy-to-understand summary of the medical note and diagnosis for a general user, explaining complex terms in simple language.'),
});
export type SummarizeMedicalNoteOutput = z.infer<typeof SummarizeMedicalNoteOutputSchema>;

export async function summarizeMedicalNote(input: SummarizeMedicalNoteInput): Promise<SummarizeMedicalNoteOutput> {
  return summarizeMedicalNoteFlow(input);
}

const summarizeMedicalNotePrompt = ai.definePrompt({
  name: 'summarizeMedicalNotePrompt',
  input: {schema: SummarizeMedicalNoteInputSchema},
  output: {schema: SummarizeMedicalNoteOutputSchema},
  prompt: `Anda adalah asisten AI yang ahli dalam menyederhanakan informasi medis yang kompleks agar mudah dipahami oleh masyarakat umum.

Tugas Anda adalah merangkum catatan medis dan diagnosis dokter yang diberikan di bawah ini ke dalam ringkasan yang jelas, ringkas, dan mudah dicerna. Pastikan untuk menjelaskan istilah medis apa pun dengan bahasa sederhana, sehingga seseorang tanpa latar belakang medis dapat memahami kondisi kesehatannya dengan cepat.

Catatan Medis:
{{{medicalNote}}}

Diagnosis:
{{{diagnosis}}}

Berikan ringkasan yang berfokus pada kondisi utama, penyebab, dan rekomendasi penting.`,
});

const summarizeMedicalNoteFlow = ai.defineFlow(
  {
    name: 'summarizeMedicalNoteFlow',
    inputSchema: SummarizeMedicalNoteInputSchema,
    outputSchema: SummarizeMedicalNoteOutputSchema,
  },
  async input => {
    const {output} = await summarizeMedicalNotePrompt(input);
    return output!;
  }
);

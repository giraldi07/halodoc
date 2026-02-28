'use server';
/**
 * @fileOverview A Genkit flow that explains medical terms in a simplified manner.
 *
 * - explainMedicalTerm - A function that handles the explanation of a medical term.
 * - ExplainMedicalTermInput - The input type for the explainMedicalTerm function.
 * - ExplainMedicalTermOutput - The return type for the explainMedicalTerm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainMedicalTermInputSchema = z.object({
  term: z.string().describe('The medical term to be explained.'),
  context: z
    .string()
    .optional()
    .describe('Optional: The full medical notes where the term appeared, for contextual explanation.'),
});
export type ExplainMedicalTermInput = z.infer<typeof ExplainMedicalTermInputSchema>;

const ExplainMedicalTermOutputSchema = z.object({
  explanation: z.string().describe('A simplified explanation of the medical term.'),
});
export type ExplainMedicalTermOutput = z.infer<typeof ExplainMedicalTermOutputSchema>;

export async function explainMedicalTerm(
  input: ExplainMedicalTermInput
): Promise<ExplainMedicalTermOutput> {
  return explainMedicalTermFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainMedicalTermPrompt',
  input: {schema: ExplainMedicalTermInputSchema},
  output: {schema: ExplainMedicalTermOutputSchema},
  prompt: `You are an AI assistant specialized in explaining complex medical terms in simple, easy-to-understand language.

Explain the following medical term in a simplified way. If context is provided, use it to make the explanation more relevant to the specific situation.

Medical Term: {{{term}}}
{{#if context}}
Context from medical notes: {{{context}}}
{{/if}}

Provide the explanation in clear, concise language suitable for a general audience.`,
});

const explainMedicalTermFlow = ai.defineFlow(
  {
    name: 'explainMedicalTermFlow',
    inputSchema: ExplainMedicalTermInputSchema,
    outputSchema: ExplainMedicalTermOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to get an explanation from the AI.');
    }
    return output;
  }
);

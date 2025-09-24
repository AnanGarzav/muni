// Summarize Municipal Documents Flow
'use server';
/**
 * @fileOverview An AI agent that summarizes lengthy municipal documents.
 *
 * - summarizeMunicipalDocument - A function that summarizes a municipal document.
 * - SummarizeMunicipalDocumentInput - The input type for the summarizeMunicipalDocument function.
 * - SummarizeMunicipalDocumentOutput - The return type for the summarizeMunicipalDocument function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMunicipalDocumentInputSchema = z.object({
  documentContent: z.string().describe('The content of the municipal document to summarize.'),
});
export type SummarizeMunicipalDocumentInput = z.infer<typeof SummarizeMunicipalDocumentInputSchema>;

const SummarizeMunicipalDocumentOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the municipal document.'),
});
export type SummarizeMunicipalDocumentOutput = z.infer<typeof SummarizeMunicipalDocumentOutputSchema>;

export async function summarizeMunicipalDocument(input: SummarizeMunicipalDocumentInput): Promise<SummarizeMunicipalDocumentOutput> {
  return summarizeMunicipalDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeMunicipalDocumentPrompt',
  input: {schema: SummarizeMunicipalDocumentInputSchema},
  output: {schema: SummarizeMunicipalDocumentOutputSchema},
  prompt: `You are an expert in summarizing municipal documents.

  Please provide a concise summary of the following document:

  {{documentContent}}`,
});

const summarizeMunicipalDocumentFlow = ai.defineFlow(
  {
    name: 'summarizeMunicipalDocumentFlow',
    inputSchema: SummarizeMunicipalDocumentInputSchema,
    outputSchema: SummarizeMunicipalDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview A translation AI agent that translates text to Vietnamese.
 *
 * - translateToVietnamese - A function that handles the translation process.
 * - TranslateToVietnameseInput - The input type for the translateToVietnamese function.
 * - TranslateToVietnameseOutput - The return type for the translateToVietnamese function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateToVietnameseInputSchema = z.object({
  text: z.string().describe('The text to translate to Vietnamese.'),
  sourceLanguage: z.string().optional().describe('The language of the text to translate. If not provided, the model will attempt to auto-detect it.'),
});
export type TranslateToVietnameseInput = z.infer<typeof TranslateToVietnameseInputSchema>;

const TranslateToVietnameseOutputSchema = z.object({
  translatedText: z.string().describe('The translated text in Vietnamese.'),
});
export type TranslateToVietnameseOutput = z.infer<typeof TranslateToVietnameseOutputSchema>;

export async function translateToVietnamese(input: TranslateToVietnameseInput): Promise<TranslateToVietnameseOutput> {
  return translateToVietnameseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateToVietnamesePrompt',
  input: {schema: TranslateToVietnameseInputSchema},
  output: {schema: TranslateToVietnameseOutputSchema},
  prompt: `You are an expert translator specializing in translating text to Vietnamese.

  Your goal is to translate the given text into natural-sounding Vietnamese.
  The original language of the text is: {{sourceLanguage}}
  If no language of origin is given, identify the language of origin and translate to Vietnamese.

  Text to translate: {{{text}}}`, 
});

const translateToVietnameseFlow = ai.defineFlow(
  {
    name: 'translateToVietnameseFlow',
    inputSchema: TranslateToVietnameseInputSchema,
    outputSchema: TranslateToVietnameseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

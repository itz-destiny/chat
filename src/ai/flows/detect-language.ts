'use server';
/**
 * @fileOverview A language detection AI agent.
 *
 * - detectLanguage - A function that handles the language detection process.
 */

import {ai} from '@/ai/genkit';
import { DetectLanguageInputSchema, DetectLanguageOutputSchema, type DetectLanguageInput, type DetectLanguageOutput } from '@/ai/flows/schemas';

export async function detectLanguage(input: DetectLanguageInput): Promise<DetectLanguageOutput> {
  return detectLanguageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectLanguagePrompt',
  input: {schema: DetectLanguageInputSchema},
  output: {schema: DetectLanguageOutputSchema},
  model: 'googleai/gemini-1.5-flash-latest',
  prompt: `You are an expert linguist. Please detect the language of the following text and respond with the language name.

Text: {{{text}}}`,
});

const detectLanguageFlow = ai.defineFlow(
  {
    name: 'detectLanguageFlow',
    inputSchema: DetectLanguageInputSchema,
    outputSchema: DetectLanguageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

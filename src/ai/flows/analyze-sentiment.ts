'use server';
/**
 * @fileOverview A sentiment analysis AI agent.
 *
 * - analyzeSentiment - A function that handles the sentiment analysis process.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeSentimentInputSchema, AnalyzeSentimentOutputSchema, type AnalyzeSentimentInput, type AnalyzeSentimentOutput } from '@/ai/flows/schemas';

export async function analyzeSentiment(input: AnalyzeSentimentInput): Promise<AnalyzeSentimentOutput> {
  return analyzeSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSentimentPrompt',
  input: {schema: AnalyzeSentimentInputSchema},
  output: {schema: AnalyzeSentimentOutputSchema},
  model: 'googleai/gemini-1.5-flash-latest',
  prompt: `You are a sentiment analysis expert. You will analyze the sentiment of the given text and provide a sentiment (positive, negative, or neutral) and a sentiment score between -1 and 1, where -1 is very negative and 1 is very positive.\n\nText: {{{text}}}`,
});

const analyzeSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeSentimentFlow',
    inputSchema: AnalyzeSentimentInputSchema,
    outputSchema: AnalyzeSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

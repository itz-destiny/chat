'use server';

/**
 * @fileOverview Summarizes lengthy chat histories for quick catch-up.
 *
 * - summarizeChatHistory - A function that summarizes chat history.
 */

import {ai} from '@/ai/genkit';
import { SummarizeChatHistoryInputSchema, SummarizeChatHistoryOutputSchema, type SummarizeChatHistoryInput, type SummarizeChatHistoryOutput } from '@/ai/flows/schemas';

export async function summarizeChatHistory(input: SummarizeChatHistoryInput): Promise<SummarizeChatHistoryOutput> {
  return summarizeChatHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeChatHistoryPrompt',
  input: {schema: SummarizeChatHistoryInputSchema},
  output: {schema: SummarizeChatHistoryOutputSchema},
  prompt: `Summarize the following chat history. Be concise and focus on the main points of the conversation.\n\nChat History:\n{{{chatHistory}}}`,
});

const summarizeChatHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeChatHistoryFlow',
    inputSchema: SummarizeChatHistoryInputSchema,
    outputSchema: SummarizeChatHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

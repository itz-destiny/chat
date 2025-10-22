'use server';

import { ai } from '@/ai/genkit';
import { ChatInputSchema, ChatOutputSchema, type ChatInput, type ChatOutput } from '@/ai/flows/schemas';

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const prompt = ai.definePrompt(
  {
    name: 'chatPrompt',
    input: { schema: ChatInputSchema },
    output: { schema: ChatOutputSchema },
    model: 'googleai/gemini-1.5-flash-latest',
    prompt: `You are VibeChat, a friendly and helpful AI assistant. Your responses should be conversational and helpful.

Continue the following conversation.

{{#each history}}
  {{role}}: {{{content}}}
{{/each}}
user: {{{message}}}
model:`,
  }
);

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

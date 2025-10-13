'use server';

import { ai } from '@/ai/genkit';
import { ChatInputSchema, ChatOutputSchema, type ChatInput, type ChatOutput } from '@/ai/flows/schemas';

const prompt = ai.definePrompt(
  {
    name: 'chatPrompt',
    input: { schema: ChatInputSchema },
    output: { schema: ChatOutputSchema },
    prompt: `You are Chatty, a friendly and helpful AI assistant. Your responses should be conversational and helpful.

Continue the following conversation.

{{#each history}}
  {{#if (eq role 'user')}}
    User: {{{content}}}
  {{else if (eq role 'model')}}
    Assistant: {{{content}}}
  {{/if}}
{{/each}}

User: {{{message}}}
Assistant:`,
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

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

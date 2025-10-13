'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export const ChatHistorySchema = z.array(ChatMessageSchema);

const ChatInputSchema = z.object({
  history: ChatHistorySchema.describe('The conversation history.'),
  message: z.string().describe('The latest user message.'),
});
type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  response: z.string().describe("The AI's response."),
});
type ChatOutput = z.infer<typeof ChatOutputSchema>;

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
{{/if}}
{{#if (eq role 'model')}}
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

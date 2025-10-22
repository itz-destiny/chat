'use server';

import { chat } from '@/ai/flows/chat';
import { summarizeChatHistory } from '@/ai/flows/summarize-chat-history';
import { trainModel } from '@/ai/flows/train-model';
import type { Message } from '@/lib/types';
import type { ChatMessage } from '@/ai/flows/schemas';

// This maps the frontend message role to the backend AI model role.
const mapRole = (role: Message['role']): ChatMessage['role'] => {
  if (role === 'assistant') {
    return 'model';
  }
  return 'user';
};

export async function sendMessageAction(
  history: Message[],
  newMessage: string
): Promise<{ botMessage: Message; analysis: Message['analysis'] }> {
  try {
    const chatHistory = history.map(
      (msg) =>
        ({
          role: mapRole(msg.role),
          content: msg.content,
        } as const)
    );

    const chatResponse = await chat({ history: chatHistory, message: newMessage });

    const botMessage: Message = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: chatResponse.response,
    };
    
    // The analysis is no longer performed, so we return a placeholder.
    const analysis = {
      sentiment: 'neutral',
      score: 0,
      language: 'unknown',
    };

    return { botMessage, analysis };
  } catch (error) {
    console.error('Error in sendMessageAction:', error);
    throw new Error('Failed to get a response from the AI.');
  }
}

export async function summarizeHistoryAction(
  history: Message[]
): Promise<string> {
  if (history.length === 0) {
    return 'There is no history to summarize.';
  }
  try {
    const chatHistory = history
      .map((msg) => `${msg.role}: ${msg.content}`)
      .join('\n');
    const { summary } = await summarizeChatHistory({ chatHistory });
    return summary;
  } catch (error) {
    console.error('Error in summarizeHistoryAction:', error);
    throw new Error('Failed to summarize the chat history.');
  }
}

export async function trainModelAction(history: Message[]): Promise<string> {
  try {
    const chatHistory = history
      .map((msg) => `${msg.role}: ${msg.content}`)
      .join('\n');
    const result = await trainModel({ modelName: 'AwesomeBot', chatHistory });
    return result.message;
  } catch (error) {
    console.error('Error in trainModelAction:', error);
    throw new Error('Failed to train the model.');
  }
}

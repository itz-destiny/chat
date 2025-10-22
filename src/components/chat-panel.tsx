'use client';

import * as React from 'react';
import type { Message } from '@/lib/types';
import { ChatInput } from './chat-input';
import { ChatMessages } from './chat-messages';

interface ChatPanelProps {
  messages: Message[];
  isLoading: boolean;
  onSubmit: (values: { message: string }) => Promise<void>;
}

export function ChatPanel({ messages, isLoading, onSubmit }: ChatPanelProps) {
  return (
    <div className="flex h-full flex-1 flex-col">
      <ChatMessages messages={messages} isLoading={isLoading} />
      <div className="mt-auto p-4 md:p-6">
        <ChatInput onSubmit={onSubmit} isLoading={isLoading} />
        <p className="text-center text-xs text-muted-foreground mt-2">
          VibeChat can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
}

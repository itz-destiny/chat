'use client';

import * as React from 'react';
import { sendMessageAction } from '@/app/actions';
import { AppSidebar } from '@/components/sidebar-content';
import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import type { Message } from '@/lib/types';
import { ChatPanel } from './chat-panel';
import { useFirebase } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';

export function ChatLayout() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: 'initial-message',
      role: 'assistant',
      content: "Hi, I'm VibeChat! How can I help you today?",
    },
  ]);
  const [isLoading, setIsLoading] = React.useState(false);
  const { auth, user, isUserLoading } = useFirebase();
  const router = useRouter();

  React.useEffect(() => {
    if (auth && !user && !isUserLoading) {
      initiateAnonymousSignIn(auth);
    }
  }, [auth, user, isUserLoading]);

  const handleSendMessage = async (values: { message: string }) => {
    if (!user) {
      router.push('/signup');
      return;
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: values.message,
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const currentHistory = [...messages];
      const { botMessage, analysis } = await sendMessageAction(currentHistory, values.message);

      setMessages(prev => {
          const updatedWithAnalysis = prev.map(msg => msg.id === userMessage.id ? { ...msg, analysis } : msg)
          return [...updatedWithAnalysis, botMessage]
      });

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: "Sorry, I'm having trouble connecting. Please try again later."
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="z-10 h-full w-full max-w-7xl rounded-lg border bg-card shadow-sm">
      <SidebarProvider>
        <AppSidebar messages={messages} />
        <SidebarInset>
          <ChatPanel 
            messages={messages} 
            isLoading={isLoading}
            onSubmit={handleSendMessage}
          />
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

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
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, query, orderBy } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const initialMessage: Message = {
  id: 'initial-message',
  role: 'assistant',
  content: "Hi, I'm VibeChat! How can I help you today?",
};

export function ChatLayout() {
  const [messages, setMessages] = React.useState<Message[]>([initialMessage]);
  const [isLoading, setIsLoading] = React.useState(false);
  const { auth, user, isUserLoading, firestore } = useFirebase();
  const router = useRouter();
  const { toast } = useToast();

  const messagesRef = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return collection(firestore, 'users', user.uid, 'chat_messages');
  }, [firestore, user?.uid]);
  
  const messagesQuery = useMemoFirebase(() => {
    if (!messagesRef) return null;
    return query(messagesRef, orderBy('timestamp', 'asc'));
  }, [messagesRef]);

  const { data: firestoreMessages, isLoading: isHistoryLoading } = useCollection<Message>(messagesQuery);
  
  // Effect to handle initial message loading and auth state changes
  React.useEffect(() => {
    if (isUserLoading || isHistoryLoading) {
      setMessages([initialMessage]); // Show initial while loading
      return;
    }

    if (user && firestoreMessages) {
      // User is logged in, show their history or initial message
      setMessages(firestoreMessages.length > 0 ? firestoreMessages : [initialMessage]);
    } else {
      // User is anonymous or logged out, start fresh
      setMessages([initialMessage]);
    }
  }, [user, isUserLoading, firestoreMessages, isHistoryLoading]);
  
  const handleSendMessage = async (values: { message: string }) => {
    if (!auth || !firestore) return;
    
    // Redirect anonymous users to sign up to save chats.
    if (user?.isAnonymous) {
      toast({
        title: 'Sign up to save your chats',
        description: 'Create an account to keep your conversation history.',
        action: (
            <button
                onClick={() => router.push('/signup')}
                className="inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-primary px-3 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
                Sign Up
            </button>
        ),
      });
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: values.message,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const { botMessage, analysis } = await sendMessageAction(messages, values.message);

      setMessages(prev => {
          const updatedWithAnalysis = prev.map(msg => msg.id === userMessage.id ? { ...msg, analysis } : msg)
          return [...updatedWithAnalysis, botMessage]
      });

      // Save messages for authenticated (non-anonymous) users
      if (user && !user.isAnonymous && messagesRef) {
        addDocumentNonBlocking(messagesRef, { ...userMessage, analysis });
        addDocumentNonBlocking(messagesRef, { ...botMessage, timestamp: new Date() });
      }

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
            isLoading={isLoading || isHistoryLoading}
            onSubmit={handleSendMessage}
          />
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

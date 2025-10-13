'use client';

import * as React from 'react';
import { BookText } from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { summarizeHistoryAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { Message } from '@/lib/types';
import { Separator } from './ui/separator';

interface SidebarContentProps {
  messages: Message[];
}

export function AppSidebar({ messages }: SidebarContentProps) {
  const { toast } = useToast();
  const [isSummarizing, setIsSummarizing] = React.useState(false);
  const assistantMessages = messages.filter(m => m.role === 'assistant');

  const handleSummarize = async () => {
    setIsSummarizing(true);
    try {
      const summary = await summarizeHistoryAction(messages);
      toast({
        title: 'Chat Summary',
        description: summary,
        duration: 15000,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to summarize the chat history.',
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BookText className="size-5" />
            </div>
            <span className="text-lg font-semibold text-foreground">Chatty</span>
        </div>
      </SidebarHeader>
      <Separator />
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleSummarize}
              disabled={isSummarizing || messages.length <= 1}
              tooltip="Summarize this conversation"
            >
              <BookText />
              <span>
                {isSummarizing ? 'Summarizing...' : 'Summarize History'}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <Separator />
      <SidebarFooter>
        <p className="text-xs text-muted-foreground p-2">
          © {new Date().getFullYear()} Chatty Inc.
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}

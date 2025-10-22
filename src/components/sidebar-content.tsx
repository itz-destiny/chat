'use client';

import * as React from 'react';
import Link from 'next/link';
import { BookText, Bot, LogOut, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { summarizeHistoryAction, trainModelAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { Message } from '@/lib/types';
import { Separator } from './ui/separator';
import { useFirebase } from '@/firebase';
import { Button } from './ui/button';

interface SidebarContentProps {
  messages: Message[];
}

export function AppSidebar({ messages }: SidebarContentProps) {
  const { toast } = useToast();
  const { auth, user, isUserLoading } = useFirebase();
  const router = useRouter();
  const [isSummarizing, setIsSummarizing] = React.useState(false);
  const [isTraining, setIsTraining] = React.useState(false);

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

  const handleTrainModel = async () => {
    setIsTraining(true);
    try {
      const result = await trainModelAction(messages);
      toast({
        title: 'Model Training',
        description: result,
        duration: 10000,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to start model training.',
      });
    } finally {
      setIsTraining(false);
    }
  };

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
      router.push('/login');
    }
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BookText className="size-5" />
          </div>
          <span className="text-lg font-semibold text-foreground">VibeChat</span>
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
              <span>{isSummarizing ? 'Summarizing...' : 'Summarize History'}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleTrainModel}
              disabled={isTraining || messages.length <= 1}
              tooltip="Train the model on this conversation"
            >
              <Bot />
              <span>{isTraining ? 'Training...' : 'Train Model'}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <Separator />
      <SidebarFooter className="p-2">
        {isUserLoading ? (
          <div className="text-sm text-muted-foreground">Loading user...</div>
        ) : user && !user.isAnonymous ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <User className="size-5" />
              <span className="text-sm font-medium">{user.email || 'User'}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="justify-start">
              <LogOut className="mr-2 size-4" />
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}

'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatAvatar } from './chat-avatar';
import { BotIcon } from './icons';
import { Badge } from './ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isLoading]);

  return (
    <ScrollArea className="flex-1" ref={scrollAreaRef}>
      <div className="p-4 md:p-6">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              layout
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              transition={{
                opacity: { duration: 0.2 },
                layout: {
                  type: 'spring',
                  bounce: 0.3,
                  duration: index * 0.05 + 0.2,
                },
              }}
              className={cn(
                'flex items-start gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start',
                'mb-6'
              )}
            >
              {message.role === 'assistant' && <ChatAvatar role="assistant" />}
              <div
                className={cn(
                  'max-w-[80%] rounded-lg p-3 text-sm shadow-sm',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card'
                )}
              >
                {message.content}
                {message.role === 'user' && message.analysis && (
                  <div className="mt-2 flex items-center justify-end gap-2 border-t border-primary/20 pt-2">
                     <TooltipProvider>
                       <Tooltip>
                         <TooltipTrigger asChild>
                            <Badge variant="secondary" className="cursor-default capitalize">{message.analysis.sentiment}</Badge>
                         </TooltipTrigger>
                         <TooltipContent>
                           <p>Sentiment Score: {message.analysis.score.toFixed(2)}</p>
                         </TooltipContent>
                       </Tooltip>
                     </TooltipProvider>
                    <Badge variant="secondary">{message.analysis.language}</Badge>
                  </div>
                )}
              </div>
              {message.role === 'user' && <ChatAvatar role="user" />}
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3 mb-6"
            >
              <ChatAvatar role="assistant" />
              <div className="flex items-center space-x-1 p-3">
                <motion.span
                  className="h-2 w-2 rounded-full bg-muted-foreground"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.span
                  className="h-2 w-2 rounded-full bg-muted-foreground"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1, delay: 0.2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.span
                  className="h-2 w-2 rounded-full bg-muted-foreground"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ScrollArea>
  );
}

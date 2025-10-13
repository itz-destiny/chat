import { User } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { BotIcon } from '@/components/icons';
import { cn } from '@/lib/utils';

interface ChatAvatarProps {
  role: 'user' | 'assistant';
}

export function ChatAvatar({ role }: ChatAvatarProps) {
  return (
    <Avatar className={cn('size-8', role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card-foreground text-card')}>
      <AvatarFallback>
        {role === 'user' ? (
          <User className="size-5" />
        ) : (
          <BotIcon className="size-5" />
        )}
      </AvatarFallback>
    </Avatar>
  );
}

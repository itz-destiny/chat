'use client';

import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SendHorizonal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

type FormValues = z.infer<typeof formSchema>;

interface ChatInputProps {
  onSubmit: (values: FormValues) => Promise<void>;
  isLoading: boolean;
}

export function ChatInput({ onSubmit, isLoading }: ChatInputProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });

  const handleSubmit: SubmitHandler<FormValues> = async (data) => {
    await onSubmit(data);
    form.reset();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (!isLoading && form.getValues('message').trim()) {
        form.handleSubmit(handleSubmit)();
      }
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="relative flex w-full items-start gap-2 rounded-lg border bg-card p-2"
      >
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Ask me anything..."
                  rows={1}
                  onKeyDown={handleKeyDown}
                  className="min-h-0 resize-none border-0 shadow-none focus-visible:ring-0"
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button
          type="submit"
          size="icon"
          variant="ghost"
          className="shrink-0"
          disabled={isLoading || !form.watch('message')}
        >
          <SendHorizonal className="size-5" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </Form>
  );
}

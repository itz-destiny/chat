import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-chat-history.ts';
import '@/ai/flows/detect-language.ts';
import '@/ai/flows/analyze-sentiment.ts';
import '@/ai/flows/chat.ts';
import '@/ai/flows/train-model.ts';

import { z } from 'genkit';

// === Schemas for analyze-sentiment.ts ===
export const AnalyzeSentimentInputSchema = z.object({
  text: z.string().describe('The text to analyze for sentiment.'),
});
export type AnalyzeSentimentInput = z.infer<typeof AnalyzeSentimentInputSchema>;

export const AnalyzeSentimentOutputSchema = z.object({
  sentiment: z
    .string()
    .describe(
      'The sentiment of the text. Possible values: positive, negative, neutral.'
    ),
  score: z.number().describe('The sentiment score of the text.'),
});
export type AnalyzeSentimentOutput = z.infer<typeof AnalyzeSentimentOutputSchema>;


// === Schemas for chat.ts ===
export const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export const ChatHistorySchema = z.array(ChatMessageSchema);

export const ChatInputSchema = z.object({
  history: ChatHistorySchema.describe('The conversation history.'),
  message: z.string().describe('The latest user message.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatOutputSchema = z.object({
  response: z.string().describe("The AI's response."),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;


// === Schemas for detect-language.ts ===
export const DetectLanguageInputSchema = z.object({
  text: z.string().describe('The text to detect the language of.'),
});
export type DetectLanguageInput = z.infer<typeof DetectLanguageInputSchema>;

export const DetectLanguageOutputSchema = z.object({
  language: z.string().describe('The detected language of the text.'),
});
export type DetectLanguageOutput = z.infer<typeof DetectLanguageOutputSchema>;


// === Schemas for summarize-chat-history.ts ===
export const SummarizeChatHistoryInputSchema = z.object({
  chatHistory: z
    .string()
    .describe('The complete chat history to be summarized.'),
});
export type SummarizeChatHistoryInput = z.infer<typeof SummarizeChatHistoryInputSchema>;

export const SummarizeChatHistoryOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the chat history.'),
});
export type SummarizeChatHistoryOutput = z.infer<typeof SummarizeChatHistoryOutputSchema>;

// === Schemas for train-model.ts ===
export const TrainModelInputSchema = z.object({
  modelName: z.string().describe('The name of the model to train.'),
  dataset: z.string().describe('A description of the dataset to use for training.'),
});
export type TrainModelInput = z.infer<typeof TrainModelInputSchema>;

export const TrainModelOutputSchema = z.object({
  status: z.string().describe('The status of the training job.'),
  message: z.string().describe('A message about the training job.'),
});
export type TrainModelOutput = z.infer<typeof TrainModelOutputSchema>;

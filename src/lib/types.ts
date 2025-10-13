export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  // Optional analysis data for user messages
  analysis?: {
    language: string;
    sentiment: string;
    score: number;
  };
}

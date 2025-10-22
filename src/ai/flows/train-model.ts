'use server';
/**
 * @fileOverview A fake model training AI agent.
 *
 * - trainModel - A function that handles the fake model training process.
 */

import { ai } from '@/ai/genkit';
import { TrainModelInputSchema, TrainModelOutputSchema, type TrainModelInput, type TrainModelOutput } from '@/ai/flows/schemas';

export async function trainModel(input: TrainModelInput): Promise<TrainModelOutput> {
  return trainModelFlow(input);
}

const trainModelFlow = ai.defineFlow(
  {
    name: 'trainModelFlow',
    inputSchema: TrainModelInputSchema,
    outputSchema: TrainModelOutputSchema,
  },
  async (input) => {
    // Simulate a delay for training
    await new Promise(resolve => setTimeout(resolve, 2000));

    return {
      status: 'completed',
      message: `Successfully "trained" the ${input.modelName} model on the ${input.dataset} dataset.`,
    };
  }
);

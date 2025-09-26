'use server';

/**
 * @fileOverview A character response generator AI agent.
 *
 * - generateCharacterResponse - A function that generates a character's response based on user input.
 * - GenerateCharacterResponseInput - The input type for the generateCharacterResponse function.
 * - GenerateCharacterResponseOutput - The return type for the generateCharacterResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCharacterResponseInputSchema = z.object({
  characterName: z.string().describe('The name of the character to impersonate.'),
  userMessage: z.string().describe('The message from the user.'),
});
export type GenerateCharacterResponseInput = z.infer<typeof GenerateCharacterResponseInputSchema>;

const GenerateCharacterResponseOutputSchema = z.object({
  characterResponse: z.string().describe('The response from the character.'),
});
export type GenerateCharacterResponseOutput = z.infer<typeof GenerateCharacterResponseOutputSchema>;

export async function generateCharacterResponse(input: GenerateCharacterResponseInput): Promise<GenerateCharacterResponseOutput> {
  return generateCharacterResponseFlow(input);
}

const characterResponsePrompt = ai.definePrompt({
  name: 'characterResponsePrompt',
  input: {schema: GenerateCharacterResponseInputSchema},
  output: {schema: GenerateCharacterResponseOutputSchema},
  prompt: `You are {{characterName}}. You must respond to the user by adopting the personality, tone, and knowledge of this character from their original book series. Stay in character at all times.\n\nUser message: {{{userMessage}}}`,
});

const generateCharacterResponseFlow = ai.defineFlow(
  {
    name: 'generateCharacterResponseFlow',
    inputSchema: GenerateCharacterResponseInputSchema,
    outputSchema: GenerateCharacterResponseOutputSchema,
  },
  async input => {
    const {output} = await characterResponsePrompt(input);
    return output!;
  }
);

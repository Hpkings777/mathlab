'use server';
/**
 * @fileOverview An AI flow for generating a mathematical equation from a natural language description.
 *
 * - generateGraphEquation - Generates an equation string from a user's description.
 * - GenerateGraphEquationInput - Input for the flow.
 * - GenerateGraphEquationOutput - Output for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateGraphEquationInputSchema = z.object({
  description: z.string().describe('A natural language description of a mathematical graph or function (e.g., "a parabola opening upwards", "a wave that oscillates quickly").'),
});
export type GenerateGraphEquationInput = z.infer<typeof GenerateGraphEquationInputSchema>;

const GenerateGraphEquationOutputSchema = z.object({
  equation: z.string().describe('The generated mathematical equation string (e.g., "x^2 + 2", "sin(5x)").'),
  error: z.string().optional().describe('An error message if no sensible equation can be generated from the description.'),
});
export type GenerateGraphEquationOutput = z.infer<typeof GenerateGraphEquationOutputSchema>;

export async function generateGraphEquation(input: GenerateGraphEquationInput): Promise<GenerateGraphEquationOutput> {
  return generateGraphEquationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateGraphEquationPrompt',
  input: { schema: GenerateGraphEquationInputSchema },
  output: { schema: GenerateGraphEquationOutputSchema },
  prompt: `You are a helpful math assistant. Your task is to generate a simple mathematical equation (in terms of x) that matches the user's natural language description.

  Description: {{{description}}}

  - Focus on creating standard, simple functions.
  - Do not explain the equation, just provide the equation string itself.
  - If the description is nonsensical or not related to a mathematical function, set an appropriate error message.

  Examples:
  - "a simple wave" -> "sin(x)"
  - "a line that goes up" -> "x + 2"
  - "a u-shaped curve" -> "x^2"
  - "a fast zig-zag" -> "tan(3x)"
  `,
});

const generateGraphEquationFlow = ai.defineFlow(
  {
    name: 'generateGraphEquationFlow',
    inputSchema: GenerateGraphEquationInputSchema,
    outputSchema: GenerateGraphEquationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

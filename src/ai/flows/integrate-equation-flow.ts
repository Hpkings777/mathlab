'use server';
/**
 * @fileOverview An AI-powered flow to find the indefinite integral of a mathematical expression.
 *
 * - integrateEquation - A function that takes an equation string and returns its integral.
 * - IntegrateEquationInput - The input type for the function.
 * - IntegrateEquationOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IntegrateEquationInputSchema = z.object({
  expression: z.string().describe('The mathematical expression to integrate (e.g., "3x^2 + 8x").'),
});
export type IntegrateEquationInput = z.infer<typeof IntegrateEquationInputSchema>;

const IntegrateEquationOutputSchema = z.object({
  integral: z.string().describe('The indefinite integral of the expression, formatted as a string (e.g., "x^3 + 4x^2 + C").'),
  error: z.string().optional().describe('An error message if the expression is invalid or cannot be processed.'),
});
export type IntegrateEquationOutput = z.infer<typeof IntegrateEquationOutputSchema>;

export async function integrateEquation(input: IntegrateEquationInput): Promise<IntegrateEquationOutput> {
  return integrateEquationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'integrateEquationPrompt',
  input: { schema: IntegrateEquationInputSchema },
  output: { schema: IntegrateEquationOutputSchema },
  prompt: `You are an expert calculus assistant. Find the indefinite integral of the following mathematical expression with respect to x.

  Expression: {{{expression}}}

  - Apply the rules of integration (reverse power rule, etc.) correctly.
  - Simplify the resulting integral.
  - Always include the constant of integration, "+ C".
  - Return the integral as a string.
  - If the input is not a valid expression, provide a helpful error message.
  `,
});

const integrateEquationFlow = ai.defineFlow(
  {
    name: 'integrateEquationFlow',
    inputSchema: IntegrateEquationInputSchema,
    outputSchema: IntegrateEquationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview An AI-powered flow to find the derivative of a mathematical expression.
 *
 * - differentiateEquation - A function that takes an equation string and returns its derivative.
 * - DifferentiateEquationInput - The input type for the function.
 * - DifferentiateEquationOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DifferentiateEquationInputSchema = z.object({
  expression: z.string().describe('The mathematical expression to differentiate (e.g., "x^3 + 4x^2").'),
});
export type DifferentiateEquationInput = z.infer<typeof DifferentiateEquationInputSchema>;

const DifferentiateEquationOutputSchema = z.object({
  derivative: z.string().describe('The derivative of the expression, formatted as a string (e.g., "3x^2 + 8x").'),
  error: z.string().optional().describe('An error message if the expression is invalid or cannot be processed.'),
});
export type DifferentiateEquationOutput = z.infer<typeof DifferentiateEquationOutputSchema>;

export async function differentiateEquation(input: DifferentiateEquationInput): Promise<DifferentiateEquationOutput> {
  return differentiateEquationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'differentiateEquationPrompt',
  input: { schema: DifferentiateEquationInputSchema },
  output: { schema: DifferentiateEquationOutputSchema },
  prompt: `You are an expert calculus assistant. Find the derivative of the following mathematical expression with respect to x.

  Expression: {{{expression}}}

  - Apply the rules of differentiation (power rule, product rule, chain rule, etc.) correctly.
  - Simplify the resulting derivative.
  - Return the derivative as a string. Do not include "dy/dx =" or similar notation, only the expression itself.
  - If the input is not a valid expression, provide a helpful error message.
  `,
});

const differentiateEquationFlow = ai.defineFlow(
  {
    name: 'differentiateEquationFlow',
    inputSchema: DifferentiateEquationInputSchema,
    outputSchema: DifferentiateEquationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

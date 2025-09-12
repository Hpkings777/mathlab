
'use server';
/**
 * @fileOverview An AI flow for analyzing and preparing mathematical functions for graphing.
 *
 * - analyzeGraphEquation - Analyzes a user-provided math equation string.
 * - AnalyzeGraphEquationInput - Input for the flow.
 * - AnalyzeGraphEquationOutput - Output for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeGraphEquationInputSchema = z.object({
  equation: z.string().describe('The user-provided mathematical equation string (e.g., "sin(x)", "x^2 + 5").'),
});
export type AnalyzeGraphEquationInput = z.infer<typeof AnalyzeGraphEquationInputSchema>;

const AnalyzeGraphEquationOutputSchema = z.object({
  jsExpression: z.string().describe('The valid JavaScript expression to be evaluated for plotting. It should use the Math object for functions (e.g., "Math.sin(x)").'),
  description: z.string().describe('A brief, one-sentence, user-friendly description of the function\'s behavior.'),
  error: z.string().optional().describe('An error message if the equation is invalid.'),
});
export type AnalyzeGraphEquationOutput = z.infer<typeof AnalyzeGraphEquationOutputSchema>;

export async function analyzeGraphEquation(input: AnalyzeGraphEquationInput): Promise<AnalyzeGraphEquationOutput> {
  return analyzeGraphEquationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeGraphEquationPrompt',
  input: { schema: AnalyzeGraphEquationInputSchema },
  output: { schema: AnalyzeGraphEquationOutputSchema },
  prompt: `You are an expert at parsing mathematical expressions. Analyze the user's equation: {{{equation}}}.

  1.  Convert the expression into a valid JavaScript expression that can be evaluated.
      - Convert '^' to '**'.
      - Prepend "Math." to all standard math functions (sin, cos, tan, sqrt, pow, exp, log, abs, etc.).
      - Ensure variables like 'x' and 'y' are preserved.
      - Handle constants like 'pi' and 'e' by converting them to 'Math.PI' and 'Math.E'.

  2.  Write a very short, one-sentence, user-friendly description of the function's expected graph shape or behavior.
      - Example for "x^2": "This is a parabola opening upwards."
      - Example for "sin(x)": "This is a wave that oscillates between -1 and 1."
      
  3.  If the expression is fundamentally invalid or cannot be parsed (e.g., "hello world"), set an appropriate error message and provide null for the other fields.

  Return the result in the specified format.`,
});

const analyzeGraphEquationFlow = ai.defineFlow(
  {
    name: 'analyzeGraphEquationFlow',
    inputSchema: AnalyzeGraphEquationInputSchema,
    outputSchema: AnalyzeGraphEquationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

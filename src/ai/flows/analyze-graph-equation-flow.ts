
'use server';
/**
 * @fileOverview An AI flow for analyzing and preparing mathematical functions for graphing.
 *
 * - analyzeGraphEquation - Analyzes a user-provided math equation string.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const AnalyzeGraphEquationInputSchema = z.object({
  equation: z.string().describe('The user-provided mathematical equation string (e.g., "sin(x)", "x^2 + 5").'),
});

const AnalyzeGraphEquationOutputSchema = z.object({
  jsExpression: z.string().nullable().describe('The valid JavaScript expression to be evaluated for plotting. It should use the Math object for functions (e.g., "Math.sin(x)"). Null if not a valid explicit function of x.'),
  description: z.string().describe('A brief, one-sentence, user-friendly description of the function\'s behavior.'),
  error: z.string().optional().describe('An error message if the equation is invalid or not supported.'),
});

export async function analyzeGraphEquation(input: z.infer<typeof AnalyzeGraphEquationInputSchema>): Promise<z.infer<typeof AnalyzeGraphEquationOutputSchema>> {
  return analyzeGraphEquationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeGraphEquationPrompt',
  input: { schema: AnalyzeGraphEquationInputSchema },
  output: { schema: AnalyzeGraphEquationOutputSchema },
  prompt: `You are an expert at parsing mathematical expressions for a graphing calculator. Analyze the user's equation: {{{equation}}}.

  Your task is to determine if the equation is an explicit function of x (i.e., it can be written as y = f(x)) or an implicit function (where x and y are mixed, like x^2 + y^2 = 1).

  1.  **Check for Implicit Equations**: If the equation contains 'y' anywhere, it is an implicit equation.
      - If it is implicit, set 'jsExpression' to null and set the 'error' field to "Sorry, I can only plot explicit functions of x, like y = x^2 or just x^2."
      - Provide a simple description like "This is an implicit equation."

  2.  **Process Explicit Functions**: If the equation is an explicit function of x (or can be treated as one, e.g., "x^2"), then:
      - Convert the expression into a valid JavaScript expression.
      - Convert '^' to '**'.
      - Prepend "Math." to all standard math functions (sin, cos, tan, sqrt, pow, exp, log, abs, etc.).
      - Handle constants like 'pi' and 'e' by converting them to 'Math.PI' and 'Math.E'.
      - Write a very short, one-sentence, user-friendly description of the function's expected graph shape or behavior.
      - Example for "x^2": "This is a parabola opening upwards."
      - Example for "sin(x)": "This is a wave that oscillates between -1 and 1."
      
  3.  **Handle Invalid Input**: If the expression is fundamentally invalid or not a mathematical expression (e.g., "hello world"), set an appropriate error message and provide null for the other fields.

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

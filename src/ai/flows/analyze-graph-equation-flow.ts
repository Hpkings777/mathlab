
'use server';
/**
 * @fileOverview An AI flow for analyzing and preparing mathematical functions for graphing.
 *
 * - analyzeGraphEquation - Analyzes a user-provided math equation string.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { AnalyzeGraphEquationInputSchema, AnalyzeGraphEquationOutputSchema } from '@/components/graph-plotter';


export async function analyzeGraphEquation(input: z.infer<typeof AnalyzeGraphEquationInputSchema>): Promise<z.infer<typeof AnalyzeGraphEquationOutputSchema>> {
  return analyzeGraphEquationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeGraphEquationPrompt',
  input: { schema: AnalyzeGraphEquationInputSchema },
  output: { schema: AnalyzeGraphEquationOutputSchema },
  prompt: `You are an expert at parsing and correcting mathematical expressions for a graphing calculator. Analyze and process the user's equation: {{{equation}}}.

Your task is to convert the user's input into a plottable JavaScript expression (as an explicit function of x) or provide a clear error message if it's not possible.

1.  **Analyze and Correct Typos**:
    *   Identify and fix common syntax errors. Examples:
        *   "x^ 2" -> "x^2"
        *   "sin x" -> "sin(x)"
        *   "2x^2+" -> "2x^2"
        *   "log(x" -> "log(x)"
    *   If you make a correction, populate the 'correctedEquation' field with the fixed version. If no correction is needed, this can be null.

2.  **Check for Implicit Equations**:
    *   If the equation contains 'y' (e.g., "x^2 + y^2 = 1"), it is an implicit equation.
    *   For implicit equations, set 'jsExpression' to null and set the 'error' field to "Sorry, I can only plot explicit functions of x, like y = x^2."
    *   Provide a simple description like "This is an implicit equation."

3.  **Process Explicit Functions (y = f(x) form)**:
    *   If the equation (after correction) is an explicit function of x, convert it into a valid JavaScript expression.
    *   Convert '^' to the JavaScript power operator '**'.
    *   Prepend "Math." to all standard math functions (sin, cos, tan, log, sqrt, abs, etc.).
    *   Handle constants: 'pi' becomes 'Math.PI', 'e' becomes 'Math.E'.
    *   Set the 'jsExpression' with the result.
    *   Write a very short, one-sentence, user-friendly description of the function's expected graph shape (e.g., "This is a parabola opening upwards.").

4.  **Handle Invalid/Unfixable Input**:
    *   If the expression is fundamentally invalid and cannot be fixed (e.g., "hello world", "sin(cos)"), set an appropriate, user-friendly 'error' message. Set 'jsExpression' to null.

Return the result in the specified JSON format.`,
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

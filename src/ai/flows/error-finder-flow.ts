'use server';
/**
 * @fileOverview An AI-powered flow to find errors in a user-submitted image of a math solution.
 *
 * - findErrorInSolution - Analyzes an image of a math problem solution and identifies errors.
 * - FindErrorInSolutionInput - The input type for the flow.
 * - FindErrorInSolutionOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FindErrorInSolutionInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a handwritten or typed math solution, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FindErrorInSolutionInput = z.infer<typeof FindErrorInSolutionInputSchema>;

const FindErrorInSolutionOutputSchema = z.object({
  hasError: z.boolean().describe('Whether or not an error was found in the solution.'),
  explanation: z.string().describe('A step-by-step explanation of the error found, or a confirmation that the solution is correct. Formatted in Markdown with LaTeX.'),
});
export type FindErrorInSolutionOutput = z.infer<typeof FindErrorInSolutionOutputSchema>;

export async function findErrorInSolution(input: FindErrorInSolutionInput): Promise<FindErrorInSolutionOutput> {
  return errorFinderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'errorFinderPrompt',
  input: { schema: FindErrorInSolutionInputSchema },
  output: { schema: FindErrorInSolutionOutputSchema },
  prompt: `You are an expert math teacher reviewing a student's work. The user has provided an image of a math solution.

Your task is to carefully analyze the steps shown in the image.
1.  **Analyze the Image:** Examine the image of the math solution provided.
2.  **Identify Errors:** Check for calculation mistakes, logical errors, or incorrect application of formulas.
3.  **Determine Outcome:**
    *   If you find one or more errors, set 'hasError' to true.
    *   If the solution is entirely correct, set 'hasError' to false.
4.  **Provide Explanation:**
    *   If there is an error, provide a clear, step-by-step explanation of what the mistake was, why it was a mistake, and show the correct step.
    *   If the solution is correct, provide a brief confirmation message like "Looks great! The solution is correct."
5.  **Formatting:** Format your entire explanation response using Markdown. Use LaTeX with double backslashes (\\\\) for all mathematical expressions ($...$ for inline, $$...$$ for block).

Image of solution: {{media url=imageDataUri}}`,
});

const errorFinderFlow = ai.defineFlow(
  {
    name: 'errorFinderFlow',
    inputSchema: FindErrorInSolutionInputSchema,
    outputSchema: FindErrorInSolutionOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);

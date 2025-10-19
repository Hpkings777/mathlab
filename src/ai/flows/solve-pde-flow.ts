'use server';
/**
 * @fileOverview An AI-powered solver for partial differential equations in physics.
 *
 * - solvePde - A function that generates step-by-step solutions for PDEs.
 * - SolvePdeInput - The input type for the function.
 * - SolvePdeOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SolvePdeInputSchema = z.object({
  problem: z.string().describe('The partial differential equation problem to solve, including context from physics.'),
});
export type SolvePdeInput = z.infer<typeof SolvePdeInputSchema>;

const SolvePdeOutputSchema = z.object({
  solution: z.string().describe('The step-by-step solution to the problem, formatted in Markdown with LaTeX.'),
});
export type SolvePdeOutput = z.infer<typeof SolvePdeOutputSchema>;

export async function solvePde(input: SolvePdeInput): Promise<SolvePdeOutput> {
  return solvePdeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'solvePdePrompt',
  input: {schema: SolvePdeInputSchema},
  output: {schema: SolvePdeOutputSchema},
  prompt: `You are an expert in mathematical physics. Your task is to solve the given partial differential equation (PDE). Provide a detailed, step-by-step solution.

  1.  **Identify the Equation:** State the name of the PDE if it's a known one (e.g., Heat Equation, Wave Equation, Laplace's Equation).
  2.  **Explain the Method:** Describe the method you will use to solve it (e.g., Separation of Variables, Fourier Transform).
  3.  **Apply Boundary/Initial Conditions:** Clearly show how the given conditions are applied to find the particular solution.
  4.  **Execute Step-by-Step:** Show all calculations for each step of the solution.
  5.  **Final Answer:** State the final solution clearly.

  Format your entire response using Markdown.
  - Use headings, lists, and bold text to structure your answer.
  - For all mathematical expressions, use standard LaTeX syntax with double backslashes (\\\\) for commands. Use the partial derivative symbol '∂' as \\\\partial.
  - For block-level equations, wrap the LaTeX in double dollar signs ($$).
  - For inline math, wrap the LaTeX in single dollar signs ($).

  Problem: {{{problem}}}

  Solution:`,
});

const solvePdeFlow = ai.defineFlow(
  {
    name: 'solvePdeFlow',
    inputSchema: SolvePdeInputSchema,
    outputSchema: SolvePdeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview An AI-powered solver for physics problems involving calculus.
 *
 * - solveCalculusPhysicsProblem - A function that generates step-by-step solutions.
 * - CalculusPhysicsProblemInput - The input type for the function.
 * - CalculusPhysicsProblemOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculusPhysicsProblemInputSchema = z.object({
  problem: z.string().describe('The calculus-based physics problem to solve.'),
});
export type CalculusPhysicsProblemInput = z.infer<typeof CalculusPhysicsProblemInputSchema>;

const CalculusPhysicsProblemOutputSchema = z.object({
  solution: z.string().describe('The step-by-step solution to the problem, formatted in Markdown with LaTeX.'),
});
export type CalculusPhysicsProblemOutput = z.infer<typeof CalculusPhysicsProblemOutputSchema>;

export async function solveCalculusPhysicsProblem(input: CalculusPhysicsProblemInput): Promise<CalculusPhysicsProblemOutput> {
  return calculusPhysicsProblemFlow(input);
}

const prompt = ai.definePrompt({
  name: 'calculusPhysicsProblemPrompt',
  input: {schema: CalculusPhysicsProblemInputSchema},
  output: {schema: CalculusPhysicsProblemOutputSchema},
  prompt: `You are an expert physics tutor specializing in problems that require calculus. Provide a detailed, step-by-step solution to the given problem.

  1.  **Identify Principles:** State the physical principles and formulas involved (e.g., Newton's Laws, kinematics, conservation of energy).
  2.  **Set Up the Calculus:** Clearly define the integral or derivative needed to solve the problem. Explain why it's necessary (e.g., "To find velocity from acceleration, we must integrate...").
  3.  **Execute Step-by-Step:** Show all calculations for both the calculus and the physics. Explain each step clearly.
  4.  **Final Answer:** State the final answer clearly with the correct units.

  Format your entire response using Markdown.
  - Use headings, lists, and bold text to structure your answer.
  - For all mathematical expressions and units, use standard LaTeX syntax with double backslashes (\\\\) for commands.
  - For block-level equations (e.g., fractions, integrals), wrap the LaTeX in double dollar signs ($$).
  - For inline math, wrap the LaTeX in single dollar signs ($).

  Problem: {{{problem}}}

  Solution:`,
});

const calculusPhysicsProblemFlow = ai.defineFlow(
  {
    name: 'calculusPhysicsProblemFlow',
    inputSchema: CalculusPhysicsProblemInputSchema,
    outputSchema: CalculusPhysicsProblemOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

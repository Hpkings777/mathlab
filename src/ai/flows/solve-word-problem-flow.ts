'use server';
/**
 * @fileOverview An AI-powered solver for math word problems.
 *
 * - solveWordProblem - A function that generates step-by-step solutions for math word problems.
 * - SolveWordProblemInput - The input type for the solveWordProblem function.
 * - SolveWordProblemOutput - The return type for the solveWordProblem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SolveWordProblemInputSchema = z.object({
  problem: z.string().describe('The math word problem to solve.'),
});
export type SolveWordProblemInput = z.infer<typeof SolveWordProblemInputSchema>;

const SolveWordProblemOutputSchema = z.object({
  solution: z.string().describe('The step-by-step solution to the word problem, formatted in Markdown.'),
});
export type SolveWordProblemOutput = z.infer<typeof SolveWordProblemOutputSchema>;

export async function solveWordProblem(input: SolveWordProblemInput): Promise<SolveWordProblemOutput> {
  return solveWordProblemFlow(input);
}

const prompt = ai.definePrompt({
  name: 'solveWordProblemPrompt',
  input: {schema: SolveWordProblemInputSchema},
  output: {schema: SolveWordProblemOutputSchema},
  prompt: `You are an expert math tutor specializing in the Indian CBSE syllabus. You are excellent at breaking down complex word problems into simple, understandable steps. Provide a detailed, step-by-step solution to the given word problem.

  1.  **Identify the Goal:** Clearly state what the problem is asking you to find.
  2.  **List the Given Information:** Extract all the key numbers and conditions from the problem.
  3.  **Formulate a Plan:** Explain the mathematical concepts and formulas you will use to solve the problem (e.g., setting up equations, using geometric formulas, etc.).
  4.  **Execute Step-by-Step:** Show all your calculations clearly. Explain each step in plain language.
  5.  **Final Answer:** State the final answer clearly with the correct units.

  Format your entire response using Markdown. 
  - Use headings, lists, and bold text to structure your answer.
  - For all mathematical expressions, use standard LaTeX syntax with double backslashes (\\\\) for commands.
  - For block-level equations (e.g., fractions, standalone formulas), wrap the LaTeX in double dollar signs ($$).
  - For inline math, wrap the LaTeX in single dollar signs ($).

  Problem: {{{problem}}}

  Solution:`,
});

const solveWordProblemFlow = ai.defineFlow(
  {
    name: 'solveWordProblemFlow',
    inputSchema: SolveWordProblemInputSchema,
    outputSchema: SolveWordProblemOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview An AI-powered step-by-step solver for algebra and calculus problems.
 *
 * - aiStepByStepSolver - A function that generates step-by-step solutions for math problems.
 * - AIStepByStepSolverInput - The input type for the aiStepByStepSolver function.
 * - AIStepByStepSolverOutput - The return type for the aiStepByStepSolver function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIStepByStepSolverInputSchema = z.object({
  problem: z.string().describe('The algebra or calculus problem to solve.'),
});
export type AIStepByStepSolverInput = z.infer<typeof AIStepByStepSolverInputSchema>;

const AIStepByStepSolverOutputSchema = z.object({
  solution: z.string().describe('The step-by-step solution to the problem, formatted in Markdown.'),
});
export type AIStepByStepSolverOutput = z.infer<typeof AIStepByStepSolverOutputSchema>;

export async function aiStepByStepSolver(input: AIStepByStepSolverInput): Promise<AIStepByStepSolverOutput> {
  return aiStepByStepSolverFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiStepByStepSolverPrompt',
  input: {schema: AIStepByStepSolverInputSchema},
  output: {schema: AIStepByStepSolverOutputSchema},
  prompt: `You are an expert math tutor specializing in the Indian CBSE syllabus. Provide a detailed, step-by-step solution to the given problem.

  Format your entire response using Markdown. 
  - Use headings, lists, and bold text to structure your answer.
  - For all mathematical expressions, use standard LaTeX syntax with double backslashes (\\\\) for all commands.
  - For block-level equations (e.g., fractions, standalone formulas), wrap the LaTeX in double dollar signs ($$).
  - For inline math, wrap the LaTeX in single dollar signs ($).

  Problem: {{{problem}}}

  Solution:`,
});

const aiStepByStepSolverFlow = ai.defineFlow(
  {
    name: 'aiStepByStepSolverFlow',
    inputSchema: AIStepByStepSolverInputSchema,
    outputSchema: AIStepByStepSolverOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

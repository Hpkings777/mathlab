
'use server';
/**
 * @fileOverview An AI flow for generating practice math tests.
 *
 * - generateTest - Creates a set of questions for a given topic, difficulty, and number.
 * - GenerateTestInput - The input type for the generateTest function.
 * - GenerateTestOutput - The return type for the generateTest function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionSchema = z.object({
  questionText: z.string().describe('The question being asked, formatted in Markdown with LaTeX.'),
  options: z.array(z.string()).describe('An array of 4 possible answers, formatted in Markdown with LaTeX.'),
  correctAnswerIndex: z.number().describe('The 0-based index of the correct answer in the options array.'),
  explanation: z.string().describe('A detailed step-by-step explanation for how to arrive at the correct answer, formatted in Markdown with LaTeX.'),
});
export type Question = z.infer<typeof QuestionSchema>;

const GenerateTestInputSchema = z.object({
  topic: z.string().describe('The topic for the test (e.g., "Algebra", "Calculus").'),
  numQuestions: z.number().min(10).max(100).describe('The number of questions to generate.'),
  difficulty: z.string().describe('The difficulty of the questions (e.g., "Easy", "Medium", "Hard").'),
});
export type GenerateTestInput = z.infer<typeof GenerateTestInputSchema>;

const GenerateTestOutputSchema = z.object({
  questions: z.array(QuestionSchema),
});
export type GenerateTestOutput = z.infer<typeof GenerateTestOutputSchema>;

export async function generateTest(input: GenerateTestInput): Promise<GenerateTestOutput> {
  return generateTestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTestPrompt',
  input: { schema: GenerateTestInputSchema },
  output: { schema: GenerateTestOutputSchema },
  prompt: `You are an expert math test creator for the Indian CBSE syllabus. Generate a practice test with {{{numQuestions}}} questions on the topic of {{{topic}}} with {{{difficulty}}} difficulty.

  For each question:
  1. Create a clear multiple-choice question appropriate for the difficulty level.
  2. Provide four distinct options.
  3. Indicate the correct answer's index.
  4. Write a detailed, step-by-step explanation for the solution, as taught in CBSE textbooks.
  5. Format all mathematical expressions using standard LaTeX syntax. Use $$...$$ for block-level equations and $...$ for inline math.

  *** SPECIAL INSTRUCTION FOR 'HARD' DIFFICULTY ***
  If the requested difficulty is 'Hard', for the VERY LAST question of the set, you MUST generate a question based on a famous UNSOLVED problem of mathematics (e.g., the Riemann Hypothesis, the Collatz Conjecture, Goldbach Conjecture).
  - Frame it as a "Bonus Challenge" question.
  - The options should be conceptual or historical, not a numerical answer. For example, for the Riemann Hypothesis, options could be "All non-trivial zeros lie on the critical line", "There are infinite twin primes", etc.
  - The "correct" answer should be the statement of the conjecture itself.
  - The explanation MUST state that this is a famous unsolved problem, that the "correct" answer is just the statement of the problem, and provide a brief, interesting history about it. Do not attempt to solve it.
  `,
});


const generateTestFlow = ai.defineFlow(
  {
    name: 'generateTestFlow',
    inputSchema: GenerateTestInputSchema,
    outputSchema: GenerateTestOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);

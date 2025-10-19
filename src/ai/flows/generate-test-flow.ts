'use server';
/**
 * @fileOverview An AI flow for generating practice math tests.
 *
 * - generateTest - Creates a set of questions for a given topic.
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
  numQuestions: z.number().min(1).max(20).describe('The number of questions to generate.'),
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
  prompt: `You are an expert math test creator for the Indian CBSE syllabus. Generate a practice test with {{{numQuestions}}} questions on the topic of {{{topic}}}.

  For each question:
  1. Create a clear multiple-choice question.
  2. Provide four distinct options.
  3. Indicate the correct answer's index.
  4. Write a detailed, step-by-step explanation for the solution, as taught in CBSE textbooks.
  5. Format all mathematical expressions using standard LaTeX syntax with double backslashes (\\\\) for commands. Use $$...$$ for block-level equations and $...$ for inline math.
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

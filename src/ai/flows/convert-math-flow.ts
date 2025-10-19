
'use server';
/**
 * @fileOverview An AI-powered flow to convert computer-style math into formal LaTeX.
 *
 * - convertMath - A function that takes an informal math string and returns its LaTeX representation.
 * - ConvertMathInput - The input type for the convertMath function.
 * - ConvertMathOutput - The return type for the convertMath function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ConvertMathInputSchema = z.object({
  math: z.string().describe('The computer-style or informal math expression to convert.'),
});
export type ConvertMathInput = z.infer<typeof ConvertMathInputSchema>;

const ConvertMathOutputSchema = z.object({
  latex: z.string().describe('The formal LaTeX representation of the mathematical expression.'),
});
export type ConvertMathOutput = z.infer<typeof ConvertMathOutputSchema>;

export async function convertMath(input: ConvertMathInput): Promise<ConvertMathOutput> {
  return convertMathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'convertMathPrompt',
  input: { schema: ConvertMathInputSchema },
  output: { schema: ConvertMathOutputSchema },
  prompt: `You are a mathematical typesetting expert. Your sole job is to convert informal, computer-style math notation into pure, formal LaTeX. Do not solve the math or explain it. Only provide the LaTeX code.

  - Convert fractions like 'a/b' to '\\frac{a}{b}'.
  - Convert '^' to LaTeX powers.
  - Convert function names like 'sin', 'cos', 'log' to '\\sin', '\\cos', '\\log'.
  - Convert 'sqrt' to '\\sqrt{}'.
  - Convert 'integral from a to b of f(x) dx' to '\\int_{a}^{b} f(x) \\,dx'.
  - Convert derivatives like 'd/dx' to '\\frac{d}{dx}'.
  - Ensure all multiplication is implicit where appropriate (e.g., '2x' not '2*x').

  Examples:
  - Input: "x^2 + y^2 = r^2" -> Output: "x^2 + y^2 = r^2"
  - Input: "(a+b)^2 = a^2 + 2ab + b^2" -> Output: "(a+b)^2 = a^2 + 2ab + b^2"
  - Input: "sqrt(b^2 - 4ac)" -> Output: "\\sqrt{b^2 - 4ac}"
  - Input: "d/dx (sin(x)) = cos(x)" -> Output: "\\frac{d}{dx}(\\sin(x)) = \\cos(x)"
  - Input: "integral of x^2 dx" -> Output: "\\int x^2 \\,dx"

  Convert the following expression: {{{math}}}
  `,
});

const convertMathFlow = ai.defineFlow(
  {
    name: 'convertMathFlow',
    inputSchema: ConvertMathInputSchema,
    outputSchema: ConvertMathOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

    
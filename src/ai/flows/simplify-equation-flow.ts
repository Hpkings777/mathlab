'use server';
/**
 * @fileOverview An AI-powered flow to simplify and analyze algebraic equations.
 *
 * - simplifyEquation - A function that takes an equation string and returns its simplified form and coefficients.
 * - SimplifyEquationInput - The input type for the simplifyEquation function.
 * - SimplifyEquationOutput - The return type for the simplifyEquation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimplifyEquationInputSchema = z.object({
  equation: z.string().describe('The algebraic equation to simplify.'),
});
export type SimplifyEquationInput = z.infer<typeof SimplifyEquationInputSchema>;

const SimplifyEquationOutputSchema = z.object({
  simplified: z.string().describe('The simplified form of the equation, ideally in ax^2 + bx + c = 0 form.'),
  a: z.number().describe('The coefficient of the x^2 term.').default(0),
  b: z.number().describe('The coefficient of the x term.').default(0),
  c: z.number().describe('The constant term.').default(0),
  isQuadratic: z.boolean().describe('Whether the equation is a quadratic equation.'),
  error: z.string().optional().describe('An error message if the input equation is invalid or cannot be processed.'),
});
export type SimplifyEquationOutput = z.infer<typeof SimplifyEquationOutputSchema>;

export async function simplifyEquation(input: SimplifyEquationInput): Promise<SimplifyEquationOutput> {
  return simplifyEquationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simplifyEquationPrompt',
  input: {schema: SimplifyEquationInputSchema},
  output: {schema: SimplifyEquationOutputSchema},
  prompt: `You are an expert algebraist. Analyze the following equation: {{{equation}}}

  1.  Simplify the equation into the standard quadratic form: ax^2 + bx + c = 0.
  2.  Extract the coefficients a, b, and c.
  3.  If the equation is not quadratic (i.e., 'a' is 0), set isQuadratic to false.
  4.  If the input is not a valid algebraic equation, set an appropriate error message.
  5.  Return the simplified equation and the coefficients. If a term is missing, its coefficient is 0.
  
  Examples:
  - "2x^2 + 3x = 5" -> simplified: "2x^2 + 3x - 5 = 0", a: 2, b: 3, c: -5, isQuadratic: true
  - "x^2 = 4" -> simplified: "x^2 + 0x - 4 = 0", a: 1, b: 0, c: -4, isQuadratic: true
  - "3x + 6 = 0" -> simplified: "3x + 6 = 0", a: 0, b: 3, c: 6, isQuadratic: false
  - "hello world" -> error: "Invalid algebraic expression."
  `,
});

const simplifyEquationFlow = ai.defineFlow(
  {
    name: 'simplifyEquationFlow',
    inputSchema: SimplifyEquationInputSchema,
    outputSchema: SimplifyEquationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

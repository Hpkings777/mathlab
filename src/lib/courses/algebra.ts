
import { Course } from '@/lib/course';
import { Sigma, Superscript } from 'lucide-react';

export const algebraCourse: Course = {
  title: 'Algebra',
  description: 'Master polynomials, linear equations, and more.',
  grade: 10,
  topics: [
    {
      title: 'Polynomials',
      icon: Superscript,
      description:
        'Learn about polynomials, their degrees, and the relationship between zeroes and coefficients.',
      content: [
        'A polynomial is an expression consisting of variables and coefficients, involving only the operations of addition, subtraction, multiplication, and non-negative integer exponentiation of variables.',
        {
          type: 'example',
          title: 'Example of a Polynomial',
          content: 'P(x) = 2x^3 - 5x^2 + 8x - 1',
        },
        'The degree of a polynomial is the highest exponent of its variable.',
        {
          type: 'tip',
          title: 'Zeroes of a Polynomial',
          content:
            'A real number ‘k’ is a zero of a polynomial P(x) if P(k) = 0. For a quadratic polynomial, the sum of zeroes is -b/a and the product of zeroes is c/a.',
        },
      ],
      questions: [
        {
          questionText: 'What is the degree of the polynomial $7x^5 - 3x^2 + 2$?',
          questionType: 'multiple-choice',
          options: ['2', '3', '5', '7'],
          correctAnswer: '5',
          explanation:
            'The degree is the highest power of the variable, which is 5.',
        },
        {
          questionText:
            'If the sum of the zeroes of the quadratic polynomial $kx^2 + 2x + 3k$ is equal to their product, then what is the value of k?',
          questionType: 'multiple-choice',
          options: ['1/3', '-1/3', '2/3', '-2/3'],
          correctAnswer: '-2/3',
          explanation:
            'Sum of zeroes = -2/k. Product of zeroes = 3k/k = 3. Given, -2/k = 3, which means k = -2/3.',
        },
      ],
    },
    {
      title: 'Pair of Linear Equations in Two Variables',
      icon: Sigma,
      description:
        'Understand how to solve pairs of linear equations graphically and algebraically.',
      content: [
        'A pair of linear equations in two variables can be represented as a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0.',
        {
          type: 'mnemonic',
          title: 'Consistency Conditions',
          content:
            'For lines to be intersecting (unique solution): a₁/a₂ ≠ b₁/b₂. For lines to be parallel (no solution): a₁/a₂ = b₁/b₂ ≠ c₁/c₂. For lines to be coincident (infinitely many solutions): a₁/a₂ = b₁/b₂ = c₁/c₂.',
        },
        'Methods for solving include substitution, elimination, and cross-multiplication.',
      ],
      questions: [
        {
          questionText:
            'For what value of k, do the equations $3x - y + 8 = 0$ and $6x - ky = -16$ represent coincident lines?',
          questionType: 'multiple-choice',
          options: ['1/2', '-1/2', '2', '-2'],
          correctAnswer: '2',
          explanation:
            'For coincident lines, a₁/a₂ = b₁/b₂ = c₁/c₂. Here, 3/6 = -1/-k = 8/16. This simplifies to 1/2 = 1/k, so k = 2.',
        },
      ],
    },
  ],
};

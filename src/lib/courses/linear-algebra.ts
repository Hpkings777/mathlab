
import { Course } from '@/lib/course';
import { Grid3x3 } from 'lucide-react';

export const linearAlgebraCourse: Course = {
  title: 'Linear Algebra',
  description: 'A gentle introduction to matrices.',
  grade: 10,
  topics: [
    {
      title: 'Introduction to Matrices',
      icon: Grid3x3,
      description:
        'Learn what matrices are and the basics of matrix addition.',
      content: [
        'A matrix is a rectangular array of numbers, symbols, or expressions, arranged in rows and columns.',
        'To add two matrices, they must have the same dimensions. We add the corresponding elements.',
      ],
      questions: [
        {
          questionText:
            'If $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$, what is $A+B$?',
          questionType: 'multiple-choice',
          options: [
            '$\\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$',
            '$\\begin{pmatrix} 5 & 12 \\\\ 21 & 32 \\end{pmatrix}$',
            'Cannot be added',
          ],
          correctAnswer:
            '$\\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$',
          explanation:
            'We add the corresponding elements: 1+5=6, 2+6=8, 3+7=10, 4+8=12.',
        },
      ],
    },
  ],
};

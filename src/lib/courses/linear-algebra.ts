
import { Course } from '@/lib/course';
import { Grid3x3 } from 'lucide-react';

export const linearAlgebraCourse: Course = {
  title: 'Linear Algebra',
  description: 'A gentle intro to matrices. Think of them as spreadsheets with superpowers. 🤓',
  grade: 10,
  topics: [
    {
      title: 'Intro to Matrices',
      icon: Grid3x3,
      description:
        'What even are matrices? Learn the basics of what they are and how to do simple operations like addition.',
      content: [
        'A **matrix** is just a grid (or a rectangular array) of numbers. They are super useful in everything from video games to data science.',
        'To add two matrices, they must have the *exact same dimensions* (same number of rows and columns). Then, you just add the numbers in the corresponding positions. It\'s like element-wise addition.',
        {
          type: 'example',
          title: 'Matrix Addition',
          content: 'If $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$, then $A+B = \\begin{pmatrix} 1+5 & 2+6 \\\\ 3+7 & 4+8 \\end{pmatrix} = \\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$',
        },
        {
          type: 'question',
          question: {
            questionText:
              'If $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$, what is $A+B$? Take your time!',
            questionType: 'multiple-choice',
            options: [
              '$\\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$',
              '$\\begin{pmatrix} 5 & 12 \\\\ 21 & 32 \\end{pmatrix}$',
              'Cannot be added',
            ],
            correctAnswer:
              '$\\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$',
            explanation:
              'To add matrices, you just add the elements in the same spot! \nTop-left: 1+5=6. \nTop-right: 2+6=8. \nBottom-left: 3+7=10. \nBottom-right: 4+8=12. \nSo the result is the first option. You got it!',
          },
        },
      ],
    },
  ],
};

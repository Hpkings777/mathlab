
import { Course } from '@/lib/course';
import { Grid3x3, Rows, Columns } from 'lucide-react';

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
        'A **matrix** is just a grid (or a rectangular array) of numbers. They are super useful in everything from video games to data science. Think of them like a super-organized spreadsheet.',
        'We describe the size of a matrix by its **dimensions**: rows × columns. A matrix with 2 rows and 3 columns is a $2 \\times 3$ matrix.',
        {
          type: 'example',
          title: 'This is a 2x3 Matrix',
          content: '$$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix}$$',
        },
        {
          type: 'question',
          question: {
            questionText: 'What are the dimensions of the matrix $\\begin{pmatrix} 7 & 8 \\\\ 9 & 10 \\\\ 11 & 12 \\end{pmatrix}$?',
            questionType: 'multiple-choice',
            options: ['$2 \\times 3$', '$3 \\times 2$', '$2 \\times 2$'],
            correctAnswer: '$3 \\times 2$',
            explanation: 'The matrix has 3 rows (the horizontal lines of numbers) and 2 columns (the vertical lines). So, its dimensions are $3 \\times 2$. Easy peasy!',
          }
        },
        'To **add or subtract** two matrices, they must have the *exact same dimensions*. Then, you just add or subtract the numbers in the corresponding positions. It\'s like element-wise arithmetic.',
        {
          type: 'example',
          title: 'Matrix Addition',
          content: 'If $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$, then $A+B = \\begin{pmatrix} 1+5 & 2+6 \\\\ 3+7 & 4+8 \\end{pmatrix} = \\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$',
        },
        {
            type: 'question',
            question: {
              questionText:
                'If $A = \\begin{pmatrix} 8 & 3 \\\\ 5 & 2 \\end{pmatrix}$ and $B = \\begin{pmatrix} 1 & 0 \\\\ 2 & 1 \\end{pmatrix}$, what is $A-B$?',
              questionType: 'multiple-choice',
              options: [
                '$\\begin{pmatrix} 7 & 3 \\\\ 3 & 1 \\end{pmatrix}$',
                '$\\begin{pmatrix} 9 & 3 \\\\ 7 & 3 \\end{pmatrix}$',
                'Cannot be subtracted',
              ],
              correctAnswer:
                '$\\begin{pmatrix} 7 & 3 \\\\ 3 & 1 \\end{pmatrix}$',
              explanation:
                'You just subtract the elements in the same spots! \nTop-left: 8-1=7. \nTop-right: 3-0=3. \nBottom-left: 5-2=3. \nBottom-right: 2-1=1. \nSo the result is the first option. You got it!',
            },
        },
      ],
    },
    {
        title: 'Matrix Multiplication',
        icon: Columns,
        description: 'Multiplying matrices is a bit weird, but it\'s where the real power lies. Let\'s master the process.',
        content: [
            "Multiplying two matrices is NOT as simple as multiplying the corresponding elements. There's a special rule you have to follow.",
            {
                type: 'tip',
                title: 'The Compatibility Rule',
                content: 'To multiply matrix A by matrix B (i.e., find $A \\times B$), the number of **columns in A** must be equal to the number of **rows in B**. \n\nIf A is $m \\times n$ and B is $n \\times p$, the resulting matrix will be $m \\times p$. \n(The \'inner\' dimensions $n$ must match, and the \'outer\' dimensions $m$ and $p$ give the size of the answer).',
            },
            {
                type: 'example',
                title: 'Can we multiply them?',
                content: 'If $A$ is $3 \\times 2$ and $B$ is $2 \\times 4$, can we find $A \\times B$? \n\nYes! The inner dimensions are both 2. The resulting matrix will be $3 \\times 4$. \n\nCan we find $B \\times A$? \n\nNo! The inner dimensions would be 4 (from B) and 3 (from A). They don\'t match.',
            },
            'The process involves taking the **dot product** of the rows of the first matrix with the columns of the second matrix. Let\'s walk through it.',
            {
                type: 'example',
                title: 'Step-by-Step Multiplication',
                content: 'Let $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$. Let\'s find $C = A \\times B$. \n\nTo get the element in the first row, first column of C ($c_{11}$), we multiply the first row of A by the first column of B: \n$c_{11} = (1)(5) + (2)(7) = 5 + 14 = 19$. \n\nFor the first row, second column ($c_{12}$): \n$c_{12} = (1)(6) + (2)(8) = 6 + 16 = 22$. \n\nFor the second row, first column ($c_{21}$): \n$c_{21} = (3)(5) + (4)(7) = 15 + 28 = 43$. \n\nFor the second row, second column ($c_{22}$): \n$c_{22} = (3)(6) + (4)(8) = 18 + 32 = 50$. \n\nSo, the final matrix is: $$C = \\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$$',
            },
            {
                type: 'question',
                question: {
                    questionText: 'If $A = \\begin{pmatrix} 2 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$, what is $A \\times B$?',
                    questionType: 'multiple-choice',
                    options: ['$\\begin{pmatrix} 6 \\\\ 4 \\end{pmatrix}$', '$\\begin{pmatrix} 10 \\end{pmatrix}$', 'Cannot be multiplied'],
                    correctAnswer: '$\\begin{pmatrix} 10 \\end{pmatrix}$',
                    explanation: 'First, check compatibility. A is $1 \\times 2$ and B is $2 \\times 1$. The inner dimensions match (2=2), so we can multiply! The result will be a $1 \\times 1$ matrix. \n\nTo find the single element, we multiply the first (and only) row of A by the first (and only) column of B: \n$(2)(3) + (1)(4) = 6 + 4 = 10$. \nSo the answer is a $1 \\times 1$ matrix containing the number 10. Nice job!',
                }
            }
        ]
    }
  ],
};


import { Course } from '@/lib/course';
import { Sigma, Superscript, Divide, Equal } from 'lucide-react';

export const algebraCourse: Course = {
  title: 'Algebra',
  description: 'Master polynomials, linear equations, and more.',
  grade: 10,
  topics: [
    {
      title: 'Polynomials',
      icon: Superscript,
      description: 'Learn about polynomials, their degrees, and the relationship between zeroes and coefficients.',
      content: [
        'A polynomial is an expression consisting of variables and coefficients, that involves only the operations of addition, subtraction, multiplication, and non-negative integer exponentiation of variables. The **degree** of a polynomial is the highest exponent of its variable.',
        {
          type: 'example',
          title: 'Example of a Polynomial',
          content: 'The expression $P(x) = 2x^3 - 5x^2 + 8x - 1$ is a polynomial of degree 3.',
        },
        '**Zeroes of a Polynomial**: A real number ‘k’ is a zero of a polynomial P(x) if $P(k) = 0$. The number of zeroes of a polynomial is the number of times its graph intersects the x-axis.',
        {
            type: 'question',
            question: {
                questionText: 'What is the degree of the polynomial $7x^5 - 3x^2 + 2$?',
                questionType: 'multiple-choice',
                options: ['2', '3', '5', '7'],
                correctAnswer: '5',
                explanation: 'The degree is the highest power of the variable in the polynomial, which in this case is 5.',
            }
        },
        'For a **quadratic polynomial** ($ax^2 + bx + c$), the zeroes are related to the coefficients:',
        {
            type: 'tip',
            title: 'Sum and Product of Zeroes',
            content: 'Let the zeroes be $\\alpha$ and $\\beta$. Then, the Sum of zeroes ($\\alpha + \\beta$) = $-b/a$ and the Product of zeroes ($\\alpha \\beta$) = $c/a$.'
        },
        {
            type: 'question',
            question: {
                questionText: 'If the sum of the zeroes of the quadratic polynomial $kx^2 + 2x + 3k$ is equal to their product, then what is the value of $k$?',
                questionType: 'multiple-choice',
                options: ['1/3', '-1/3', '2/3', '-2/3'],
                correctAnswer: '-2/3',
                explanation: 'Here, $a=k$, $b=2$, $c=3k$. Sum of zeroes = $-b/a = -2/k$. Product of zeroes = $c/a = 3k/k = 3$. Given that Sum = Product, we have $-2/k = 3$, which means $k = -2/3$.',
            }
        }
      ],
    },
    {
      title: 'Pair of Linear Equations in Two Variables',
      icon: Equal,
      description: 'Understand how to solve pairs of linear equations graphically and algebraically.',
      content: [
        'A pair of linear equations in two variables can be represented as:\n$a₁x + b₁y + c₁ = 0$\n$a₂x + b₂y + c₂ = 0$',
        'The solution to this system of equations can be found graphically. The solution is the point where the two lines intersect.',
        {
          type: 'mnemonic',
          title: 'Conditions for Consistency',
          content: 'Comparing the ratios of coefficients tells us about the nature of the solution.',
        },
        '1. If $\\frac{a₁}{a₂} \\neq \\frac{b₁}{b₂}$, the lines intersect at a unique point (Consistent system, unique solution).\n2. If $\\frac{a₁}{a₂} = \\frac{b₁}{b₂} = \\frac{c₁}{c₂}$, the lines are coincident (Consistent system, infinitely many solutions).\n3. If $\\frac{a₁}{a₂} = \\frac{b₁}{b₂} \\neq \\frac{c₁}{c₂}$, the lines are parallel (Inconsistent system, no solution).',
        {
            type: 'question',
            question: {
                questionText: 'For what value of $k$, do the equations $3x - y + 8 = 0$ and $6x - ky = -16$ represent coincident lines?',
                questionType: 'multiple-choice',
                options: ['1/2', '-1/2', '2', '-2'],
                correctAnswer: '2',
                explanation: 'For coincident lines, the condition is $\\frac{a₁}{a₂} = \\frac{b₁}{b₂} = \\frac{c₁}{c₂}$. Here, we have $\\frac{3}{6} = \\frac{-1}{-k} = \\frac{8}{16}$. This simplifies to $\\frac{1}{2} = \\frac{1}{k}$, so $k = 2$.',
            }
        },
        'Algebraic methods for solving these equations include:\n- **Substitution Method**: Solve one equation for one variable and substitute that expression into the other equation.\n- **Elimination Method**: Add or subtract the equations to eliminate one variable.',
      ],
    },
    {
        title: 'Division Algorithm for Polynomials',
        icon: Divide,
        description: 'Learn how to divide one polynomial by another.',
        content: [
            'Just like numbers, polynomials can be divided. The Division Algorithm states that for any two polynomials $p(x)$ and $g(x)$ where $g(x) \\neq 0$, we can find polynomials $q(x)$ (quotient) and $r(x)$ (remainder) such that:\n$p(x) = g(x) \\cdot q(x) + r(x)$',
            'The degree of the remainder $r(x)$ is always less than the degree of the divisor $g(x)$, or $r(x)=0$.',
            {
                type: 'tip',
                title: 'Finding Other Zeroes',
                content: 'If you know one or more zeroes of a polynomial, you can use division to find the others. For example, if $k$ is a zero, then $(x-k)$ is a factor. You can divide the polynomial by this factor to get a smaller polynomial.'
            },
            {
                type: 'question',
                question: {
                    questionText: 'On dividing $x^3 - 3x^2 + x + 2$ by a polynomial $g(x)$, the quotient and remainder were $x - 2$ and $-2x + 4$, respectively. What is $g(x)$?',
                    questionType: 'multiple-choice',
                    options: ['$x^2 - x + 1$', '$x^2 + x + 1$', '$x^2 - x - 1$'],
                    correctAnswer: '$x^2 - x + 1$',
                    explanation: 'We have $p(x) = x^3 - 3x^2 + x + 2$, $q(x) = x - 2$, and $r(x) = -2x + 4$. From the division algorithm, $p(x) = g(x)q(x) + r(x)$.\nSo, $g(x) = \\frac{p(x) - r(x)}{q(x)} = \\frac{(x^3 - 3x^2 + x + 2) - (-2x + 4)}{x - 2} = \\frac{x^3 - 3x^2 + 3x - 2}{x - 2}$.\nPerforming the polynomial division gives $g(x) = x^2 - x + 1$.'
                }
            }
        ]
    }
  ],
};

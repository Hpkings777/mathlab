
import { Course } from '@/lib/course';
import { Sigma, Superscript, Divide, Equal } from 'lucide-react';

export const algebraCourse: Course = {
  title: 'Algebra',
  description: "Master polynomials, linear equations, and more. It's not as scary as it looks, promise! 😉",
  grade: 10,
  topics: [
    {
      title: 'Polynomials 101',
      icon: Superscript,
      description: "Ever wonder what's up with all those 'x's and 'y's? Let's dive into the world of polynomials and become pros.",
      content: [
        "A polynomial is basically a fancy math expression with variables (like x), coefficients (numbers in front of variables), and exponents (the little numbers up top). The key rule? The exponents *must* be non-negative whole numbers. No weird fractions or negative powers allowed! For a deeper dive, check out this [video for algebra](https://www.khanacademy.org/math/algebra-home/alg-intro-to-algebra).",
        'The **degree** of a polynomial is just the highest exponent you can find. It tells you a lot about the polynomial\'s shape and how many times it *could* cross the x-axis.',
        {
          type: 'example',
          title: 'Meet the Players',
          content: 'In the polynomial $P(x) = 2x^3 - 5x^2 + 8x - 1$, the degree is 3. The coefficients are 2, -5, 8, and -1.',
        },
        '**Zeroes of a Polynomial**: Think of zeroes as the "roots" or the x-intercepts of the polynomial\'s graph. It\'s where the graph hits the x-axis. A real number ‘k’ is a zero of a polynomial P(x) if $P(k) = 0$. Finding them is like a treasure hunt!',
        {
            type: 'question',
            question: {
                questionText: 'What is the degree of the polynomial $7x^5 - 3x^2 + 2$? No pressure!',
                questionType: 'multiple-choice',
                options: ['2', '3', '5', '7'],
                correctAnswer: '5',
                explanation: 'The degree is just the highest power (exponent) of the variable. In this case, the biggest power is 5, so the degree is 5. You got this!',
            }
        },
        'For a **quadratic polynomial** (degree 2), which looks like $ax^2 + bx + c$, the zeroes have a cool relationship with the coefficients.',
        {
            type: 'tip',
            title: 'Hacker Tip: Sum & Product of Zeroes',
            content: "Why solve the whole thing when you can find shortcuts? For a quadratic, if the zeroes are $\\alpha$ and $\\beta$, then:\n\n*   **Sum of zeroes** ($\\alpha + \\beta$) = $-b/a$\n*   **Product of zeroes** ($\\alpha \\beta$) = $c/a$\n\nThis is a super useful trick for multiple-choice questions!"
        },
        {
            type: 'question',
            question: {
                questionText: 'If the sum of the zeroes of the quadratic polynomial $kx^2 + 2x + 3k$ is equal to their product, what\'s the value of $k$? 🤔',
                questionType: 'multiple-choice',
                options: ['1/3', '-1/3', '2/3', '-2/3'],
                correctAnswer: '-2/3',
                explanation: 'Let\'s break it down. Here, $a=k$, $b=2$, and $c=3k$. \n\n*   Sum of zeroes = $-b/a = -2/k$. \n*   Product of zeroes = $c/a = 3k/k = 3$. \n\nThey told us Sum = Product, so we set them equal: $-2/k = 3$. \nSolving for k, we get $k = -2/3$. Easy peasy!',
            }
        }
      ],
    },
    {
      title: 'Linear Equations in Two Variables',
      icon: Equal,
      description: "Solving for two variables at once? No problem. We'll learn how to handle these pairs, graphically and algebraically.",
      content: [
        'A pair of linear equations in two variables, x and y, looks like this:\n$a₁x + b₁y + c₁ = 0$\n$a₂x + b₂y + c₂ = 0$',
        'Graphically, the solution is just the point where the two lines cross. But what if they don\'t cross? Or what if they are the *same* line?',
        {
          type: 'mnemonic',
          title: 'The Coefficient Code',
          content: "You can predict how the lines will behave just by comparing the ratios of their coefficients. It's like having cheat codes!",
        },
        '1. If $\\frac{a₁}{a₂} \\neq \\frac{b₁}{b₂}$ $\\rightarrow$ **Intersecting Lines** (One unique solution. The system is happy and "consistent").\n\n2. If $\\frac{a₁}{a₂} = \\frac{b₁}{b₂} = \\frac{c₁}{c₂}$ $\\rightarrow$ **Coincident Lines** (The lines are the same! Infinitely many solutions. Also "consistent").\n\n3. If $\\frac{a₁}{a₂} = \\frac{b₁}{b₂} \\neq \\frac{c₁}{c₂}$ $\\rightarrow$ **Parallel Lines** (The lines never meet. No solution. The system is sad and "inconsistent").',
        {
            type: 'question',
            question: {
                questionText: 'For what value of $k$ do the equations $3x - y + 8 = 0$ and $6x - ky = -16$ represent coincident lines (the same line)?',
                questionType: 'multiple-choice',
                options: ['1/2', '-1/2', '2', '-2'],
                correctAnswer: '2',
                explanation: "For coincident lines, we need the 'all equal' cheat code: $\\frac{a₁}{a₂} = \\frac{b₁}{b₂} = \\frac{c₁}{c₂}$.\n\nLet's plug in our numbers: $\\frac{3}{6} = \\frac{-1}{-k} = \\frac{8}{16}$. \nThis simplifies to $\\frac{1}{2} = \\frac{1}{k}$. So, it\'s obvious that $k$ must be 2. You\'re a natural!",
            }
        },
        'When you need the exact answer, you can use algebra:\n- **Substitution Method**: Solve one equation for `y` and plug that into the second equation. It\'s like swapping players in a game!\n- **Elimination Method**: Line up the equations and add or subtract them to completely eliminate one variable. Pow! 💥',
      ],
    },
    {
        title: 'Polynomial Division',
        icon: Divide,
        description: "You've divided numbers, but have you ever divided... polynomials? Let's learn this powerful technique.",
        content: [
            "Believe it or not, you can divide polynomials using a method that's a lot like long division from elementary school. The **Division Algorithm** is the formal rule for this. It says for any two polynomials $p(x)$ (the dividend) and $g(x)$ (the divisor), you can find a quotient $q(x)$ and a remainder $r(x)$ such that:",
            {
              type: 'example',
              title: 'The Golden Rule',
              content: '$$p(x) = g(x) \\cdot q(x) + r(x)$$\n(Dividend = Divisor × Quotient + Remainder)',
            },
            'The most important part? The degree of the remainder $r(x)$ has to be *less than* the degree of the divisor $g(x)$. If the remainder is 0, it means $g(x)$ is a perfect factor of $p(x)$! 🎉',
            {
                type: 'tip',
                title: 'Secret Agent: Finding Other Zeroes',
                content: "If you already know one zero of a polynomial (let's say $k$), you've found a secret weapon! You know that $(x-k)$ is a factor. You can divide your big polynomial by this factor to get a smaller, simpler polynomial to work with. It makes finding the other zeroes SO much easier."
            },
            {
                type: 'question',
                question: {
                    questionText: "Let's say we divide $x^3 - 3x^2 + x + 2$ by a mystery polynomial $g(x)$. The quotient we get is $x - 2$ and the remainder is $-2x + 4$. Can you find the mystery polynomial $g(x)$?",
                    questionType: 'multiple-choice',
                    options: ['$x^2 - x + 1$', '$x^2 + x + 1$', '$x^2 - x - 1$'],
                    correctAnswer: '$x^2 - x + 1$',
                    explanation: 'Time to be a math detective! We use the Division Algorithm: $p(x) = g(x)q(x) + r(x)$.\nWe need to find $g(x)$, so let\'s rearrange the formula: \n$g(x) = \\frac{p(x) - r(x)}{q(x)}$\n\nNow, plug in what we know:\n$g(x) = \\frac{(x^3 - 3x^2 + x + 2) - (-2x + 4)}{x - 2}$\n\nSimplify the top part first (watch out for the minus signs!):\n$g(x) = \\frac{x^3 - 3x^2 + 3x - 2}{x - 2}$\n\nNow, you just do the polynomial long division. When you do, you\'ll find that the answer is $x^2 - x + 1$. Case closed!',
                }
            }
        ]
    }
  ],
};

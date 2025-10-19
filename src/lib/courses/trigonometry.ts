
import { Course } from '@/lib/course';
import { Pi } from 'lucide-react';

export const trigonometryCourse: Course = {
  title: 'Trigonometry',
  description: 'Master the magic of angles and triangles with sin, cos, and tan. 📐✨',
  grade: 10,
  topics: [
    {
      title: 'Trigonometric Ratios',
      icon: Pi,
      description:
        'Get to know the three musketeers of trigonometry: Sine, Cosine, and Tangent.',
      content: [
        'Trigonometry is all about the relationship between the angles and side lengths of right-angled triangles.',
        {
          type: 'mnemonic',
          title: 'SOH CAH TOA',
          content:
            "This is the most famous mnemonic in all of math! It's the key to remembering the main ratios:\n\n*   **SOH**: **S**in(θ) = **O**pposite / **H**ypotenuse\n*   **CAH**: **C**os(θ) = **A**djacent / **H**ypotenuse\n*   **TOA**: **T**an(θ) = **O**pposite / **A**djacent",
        },
        {
          type: 'question',
          question: {
            questionText: 'In a right-angled triangle, if $cos(A) = 4/5$, what is the value of $tan(A)$?',
            questionType: 'multiple-choice',
            options: ['3/5', '3/4', '4/3', '5/3'],
            correctAnswer: '3/4',
            explanation:
              'From SOH CAH TOA, we know that cos(A) = Adjacent/Hypotenuse. So, we have a triangle where the adjacent side is 4 and the hypotenuse is 5.\n\nTo find the opposite side, we use the Pythagorean theorem: $a^2 + b^2 = c^2$. \n$Opposite^2 + 4^2 = 5^2$\n$Opposite^2 + 16 = 25$\n$Opposite^2 = 9$\n$Opposite = 3$.\n\nNow we can find tan(A) = Opposite/Adjacent = 3/4. Done!',
          },
        },
      ],
    },
    {
      title: 'Trigonometric Identities',
      icon: Pi,
      description: 'Learn the fundamental equations that are always true in trigonometry. These are your superpowers.',
      content: [
        'Trigonometric identities are special equations that are true for *all* values of the angles involved. The most important one is the Pythagorean Identity.',
        {
          type: 'example',
          title: 'The #1 Identity: Pythagorean Identity',
          content: '$$sin^2(θ) + cos^2(θ) = 1$$\nThis identity comes directly from the Pythagorean theorem and is the foundation for many other proofs.',
        },
        {
          type: 'question',
          question: {
            questionText: 'Can you simplify the expression $(sec(A) + tan(A))(1 - sin(A))$?',
            questionType: 'multiple-choice',
            options: ['sin(A)', 'cos(A)', 'sec(A)', '1'],
            correctAnswer: 'cos(A)',
            explanation:
              "This looks scary, but it's just about substitution! Let's convert everything to sin and cos:\n\n$sec(A) = \\frac{1}{cos(A)}$ and $tan(A) = \\frac{sin(A)}{cos(A)}$\n\nSo, the expression becomes: $(\\frac{1}{cos(A)} + \\frac{sin(A)}{cos(A)})(1 - sin(A))$\n\nCombine the first part: $(\\frac{1+sin(A)}{cos(A)})(1-sin(A))$\n\nMultiply the tops: $\\frac{(1+sin(A))(1-sin(A))}{cos(A)}$\n\nRecognize the difference of squares on top? $(1-sin^2(A))$.\n\nSo we have: $\\frac{1-sin^2(A)}{cos(A)}$\n\nFrom our #1 identity, we know $1-sin^2(A) = cos^2(A)$.\n\nSo it becomes: $\\frac{cos^2(A)}{cos(A)} = cos(A)$. And that's our answer!",
          },
        },
      ],
    },
  ],
};

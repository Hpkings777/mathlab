
import { Course } from '@/lib/course';
import { Pi } from 'lucide-react';

export const trigonometryCourse: Course = {
  title: 'Trigonometry',
  description: 'Introduction to trigonometric ratios and identities.',
  grade: 10,
  topics: [
    {
      title: 'Trigonometric Ratios',
      icon: Pi,
      description:
        'Understand the relationships between the angles and sides of a right-angled triangle.',
      content: [
        'The main trigonometric ratios are Sine (sin), Cosine (cos), and Tangent (tan).',
        {
          type: 'mnemonic',
          title: 'SOH CAH TOA',
          content:
            'SOH: Sin(θ) = Opposite/Hypotenuse, CAH: Cos(θ) = Adjacent/Hypotenuse, TOA: Tan(θ) = Opposite/Adjacent.',
        },
      ],
      questions: [
        {
          questionText: 'If $cos(A) = 4/5$, then the value of $tan(A)$ is?',
          questionType: 'multiple-choice',
          options: ['3/5', '3/4', '4/3', '5/3'],
          correctAnswer: '3/4',
          explanation:
            'Given cos(A) = 4/5 (Adjacent/Hypotenuse). By Pythagoras theorem, Opposite = $\\sqrt{5^2 - 4^2} = \\sqrt{9} = 3$. So, tan(A) = Opposite/Adjacent = 3/4.',
        },
      ],
    },
    {
      title: 'Trigonometric Identities',
      icon: Pi,
      description: 'Learn and apply fundamental trigonometric identities.',
      content: [
        'Trigonometric identities are equations that are true for all values of the variables involved.',
        {
          type: 'example',
          title: 'Pythagorean Identity',
          content: 'sin²(θ) + cos²(θ) = 1',
        },
      ],
      questions: [
        {
          questionText: 'The value of $(sec(A) + tan(A))(1 - sin(A))$ is?',
          questionType: 'multiple-choice',
          options: ['sin(A)', 'cos(A)', 'sec(A)', 'cosec(A)'],
          correctAnswer: 'cos(A)',
          explanation:
            '$(1/cos(A) + sin(A)/cos(A))(1 - sin(A)) = ((1+sin(A))/cos(A))(1-sin(A)) = (1-sin²(A))/cos(A) = cos²(A)/cos(A) = cos(A)$.',
        },
      ],
    },
  ],
};

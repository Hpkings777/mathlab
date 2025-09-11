
import { Course } from '@/lib/course';
import { Baseline } from 'lucide-react';

export const calculusCourse: Course = {
  title: 'Calculus',
  description: 'Get a glimpse into the world of limits and derivatives.',
  grade: 10,
  topics: [
    {
      title: 'Introduction to Limits',
      icon: Baseline,
      description:
        'Understand the concept of a limit, the foundation of calculus.',
      content: [
        "In simple terms, a limit is the value that a function 'approaches' as the input 'approaches' some value.",
        {
          type: 'tip',
          title: 'Why Limits?',
          content:
            "Limits are crucial for defining continuity, derivatives, and integrals. It's the 'what if we get super close?' question in math.",
        },
      ],
      questions: [
        {
          questionText:
            'What is the value of the limit: $\\lim_{x \\to 2} (3x + 1)$?',
          questionType: 'multiple-choice',
          options: ['5', '6', '7', 'The limit does not exist'],
          correctAnswer: '7',
          explanation:
            'For this polynomial function, we can directly substitute the value. So, 3(2) + 1 = 7.',
        },
      ],
    },
  ],
};

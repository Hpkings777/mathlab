
import { Course } from '@/lib/course';
import { Baseline } from 'lucide-react';

export const calculusCourse: Course = {
  title: 'Calculus',
  description: 'Get a sneak peek into the world of limits and derivatives. This is where math gets really powerful! 🚀',
  grade: 10,
  topics: [
    {
      title: 'Intro to Limits',
      icon: Baseline,
      description:
        "What happens when you get suuuuper close to a value but don't quite touch it? That's a limit! It's the foundation of all of calculus.",
      content: [
        "In everyday life, we think of a 'limit' as a boundary you can't cross, like a speed limit. In calculus, a limit is the value that a function 'approaches' as the input 'approaches' some value. It's all about getting infinitely close. To get started, check out this [video for calculus](https://www.youtube.com/watch?v=MO-AExWdl4Q).",
        {
          type: 'tip',
          title: 'Why should I care?',
          content:
            "Limits are the secret sauce behind everything in calculus. They help us define continuity (no breaks in a graph), derivatives (instantaneous speed!), and integrals (area under a curve). It's a HUGE concept.",
        },
        {
          type: 'question',
          question: {
            questionText:
              'If you have the function $f(x) = 3x + 1$, what value does it approach as $x$ gets infinitely close to 2? In other words, what is $\\lim_{x \\to 2} (3x + 1)$?',
            questionType: 'multiple-choice',
            options: ['5', '6', '7', 'The limit does not exist'],
            correctAnswer: '7',
            explanation:
              "For a simple, well-behaved function like this (it's just a straight line!), you can often find the limit by just plugging in the value. So, $3(2) + 1 = 7$. As x gets closer to 2, the function's value gets closer to 7. Boom!",
          },
        },
      ],
    },
  ],
};

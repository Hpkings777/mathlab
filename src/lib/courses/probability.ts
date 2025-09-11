
import { Course } from '@/lib/course';
import { AreaChart, Dice6 } from 'lucide-react';

export const probabilityCourse: Course = {
  title: 'Probability',
  description: "What are the chances? Let's figure it out with math! 🎲",
  grade: 10,
  topics: [
    {
      title: 'The Basics of Chance',
      icon: Dice6,
      description:
        'Learn the fundamental rule of probability and how to calculate the chances of an event happening.',
      content: [
        '**Probability** is just a fancy word for the measure of how likely something is to happen. It\'s a number between 0 (impossible) and 1 (certain).',
        {
          type: 'example',
          title: 'The Golden Formula',
          content:
            '$$P(Event) = \\frac{\\text{Number of ways it can happen}}{\\text{Total number of possible outcomes}}$$\nThis is the key to almost all basic probability problems!',
        },
        'So, if you\'re rolling a standard six-sided die, the probability of rolling a 4 is $\\frac{1}{6}$ because there\'s only one "4" and six total possible outcomes.',
        {
          type: 'question',
          question: {
            questionText:
              'A bag contains 3 red balls and 5 black balls. If you draw one ball at random, what is the probability that it\'s red?',
            questionType: 'multiple-choice',
            options: ['3/8', '5/8', '3/5', '8/3'],
            correctAnswer: '3/8',
            explanation:
              'Let\'s use the formula! \n*   Number of ways to get a red ball (favorable outcomes) = 3. \n*   Total number of possible outcomes (total balls) = 3 + 5 = 8. \n\nSo, the probability is $\\frac{3}{8}$. Simple as that!',
          },
        },
      ],
    },
  ],
};

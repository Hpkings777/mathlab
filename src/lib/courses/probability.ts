
import { Course } from '@/lib/course';
import { AreaChart, Dice6 } from 'lucide-react';

export const probabilityCourse: Course = {
  title: 'Probability',
  description: 'Understand the basics of chance and outcomes.',
  grade: 10,
  topics: [
    {
      title: 'Basics of Probability',
      icon: Dice6,
      description:
        'Learn how to calculate the probability of an event occurring.',
      content: [
        'Probability is the measure of the likelihood of an event. It is calculated as:',
        {
          type: 'example',
          title: 'Probability Formula',
          content:
            'P(E) = (Number of favorable outcomes) / (Total number of outcomes)',
        },
        'The probability of any event is always between 0 and 1, inclusive.',
      ],
      questions: [
        {
          questionText:
            'A bag contains 3 red balls and 5 black balls. A ball is drawn at random from the bag. What is the probability that the ball drawn is red?',
          questionType: 'multiple-choice',
          options: ['3/8', '5/8', '3/5', '1'],
          correctAnswer: '3/8',
          explanation:
            'Total balls = 3 + 5 = 8. Favorable outcomes (red balls) = 3. So, P(red) = 3/8.',
        },
      ],
    },
  ],
};


import { Course } from '@/lib/course';
import { Orbit, Triangle } from 'lucide-react';

export const geometryCourse: Course = {
  title: 'Geometry',
  description: 'Explore triangles, circles, and their properties.',
  grade: 10,
  topics: [
    {
      title: 'Triangles',
      icon: Triangle,
      description:
        'Dive into the properties of similar triangles and the Basic Proportionality Theorem.',
      content: [
        'Two triangles are similar if their corresponding angles are equal and their corresponding sides are in the same ratio.',
        {
          type: 'mnemonic',
          title: 'Similarity Criteria',
          content:
            'AAA (Angle-Angle-Angle), SAS (Side-Angle-Side), SSS (Side-Side-Side). Remember these to prove similarity!',
        },
        {
          type: 'tip',
          title: 'Basic Proportionality Theorem (Thales\'s Theorem)',
          content:
            'If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.',
        },
      ],
      questions: [
        {
          questionText:
            'In $\\triangle ABC$, DE || BC. If AD = 1.5 cm, DB = 3 cm and AE = 1 cm, then EC is?',
          questionType: 'multiple-choice',
          options: ['1.5 cm', '2 cm', '2.5 cm', '3 cm'],
          correctAnswer: '2 cm',
          explanation:
            'By BPT, AD/DB = AE/EC. So, 1.5/3 = 1/EC. This gives EC = 3/1.5 = 2 cm.',
        },
      ],
    },
    {
      title: 'Circles',
      icon: Orbit,
      description: 'Learn about tangents to a circle and their properties.',
      content: [
        'A tangent to a circle is a line that intersects the circle at exactly one point.',
        'The tangent at any point of a circle is perpendicular to the radius through the point of contact.',
        {
          type: 'example',
          title: 'Length of Tangents',
          content:
            'The lengths of tangents drawn from an external point to a circle are equal.',
        },
      ],
      questions: [
        {
          questionText:
            'From a point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the center is 25 cm. The radius of the circle is?',
          questionType: 'multiple-choice',
          options: ['7 cm', '12 cm', '15 cm', '24.5 cm'],
          correctAnswer: '7 cm',
          explanation:
            'Let the center be O and tangent point be T. $\\triangle OTQ$ is a right-angled triangle. By Pythagoras theorem, OQ² = OT² + TQ². So, 25² = r² + 24², which gives r² = 625 - 576 = 49. So, r = 7 cm.',
        },
      ],
    },
  ],
};

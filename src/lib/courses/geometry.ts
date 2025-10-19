
import { Course } from '@/lib/course';
import { Orbit, Triangle } from 'lucide-react';

export const geometryCourse: Course = {
  title: 'Geometry',
  description: 'Explore the world of shapes, from triangles to circles. Time to become a shape wizard. 🧙‍♂️',
  grade: 10,
  topics: [
    {
      title: 'Similar Triangles',
      icon: Triangle,
      description:
        'What does it mean for two triangles to be "similar"? Let\'s dive into the Basic Proportionality Theorem and more.',
      content: [
        'Two triangles are **similar** if they have the same shape, but not necessarily the same size. This means their corresponding angles are equal, and their corresponding sides are all in the same ratio. For a more detailed explanation, see this [video for geometry](https://www.youtube.com/watch?v=MO-AExWdl4Q).',
        {
          type: 'mnemonic',
          title: 'How to Prove Similarity',
          content:
            'Remember these three cheat codes: \n* **AAA** (Angle-Angle-Angle): If all angles match, they\'re similar. (Actually, you only need two - AA - because the third is forced to be equal!)\n* **SAS** (Side-Angle-Side): If two sides are proportional and the angle *between* them is equal, they\'re similar.\n* **SSS** (Side-Side-Side): If all three corresponding sides have the same ratio, they\'re similar.',
        },
        {
          type: 'tip',
          title: 'Thales\'s Theorem (BPT)',
          content:
            "The Basic Proportionality Theorem is a game-changer. It says if you draw a line parallel to one side of a triangle, it cuts the other two sides proportionally. It creates a mini-you of the original triangle!",
        },
        {
          type: 'question',
          question: {
            questionText:
              'In $\\triangle ABC$, a line DE is drawn parallel to BC. If AD = 1.5 cm, DB = 3 cm and AE = 1 cm, what is the length of EC?',
            questionType: 'multiple-choice',
            options: ['1.5 cm', '2 cm', '2.5 cm', '3 cm'],
            correctAnswer: '2 cm',
            explanation:
              'This is a classic BPT problem! The theorem says $\\frac{AD}{DB} = \\frac{AE}{EC}$.\nLet\'s plug in the numbers: $\\frac{1.5}{3} = \\frac{1}{EC}$.\nThis simplifies to $0.5 = \\frac{1}{EC}$.\nSolving for EC, you get $EC = \\frac{1}{0.5} = 2$ cm. Got it!',
          },
        },
      ],
    },
    {
      title: 'Circles & Tangents',
      icon: Orbit,
      description: 'Let\'s talk about circles and the lines that just "touch" them - tangents.',
      content: [
        'A **tangent** is a line that hits a circle at exactly one point. Think of a skateboard wheel rolling on the ground - the ground is a tangent to the wheel.',
        '**Rule #1**: The tangent line is always perpendicular (at a 90° angle) to the radius at the point of contact. This is super important and creates right-angled triangles everywhere!',
        {
          type: 'example',
          title: 'Ice Cream Cone Rule',
          content:
            'Imagine an external point as your hand holding two tangent lines to a circle (the ice cream scoop). The lengths of the tangents from your hand to the scoop are *always* equal. 🍦',
        },
        {
          type: 'question',
          question: {
            questionText:
              'From a point Q, the length of the tangent to a circle is 24 cm. The distance of Q from the center of the circle is 25 cm. What is the radius of the circle?',
            questionType: 'multiple-choice',
            options: ['7 cm', '12 cm', '15 cm', '24.5 cm'],
            correctAnswer: '7 cm',
            explanation:
              'Let the center be O and the tangent point be T. Because the radius is perpendicular to the tangent, $\\triangle OTQ$ is a right-angled triangle! \n\nWe can use the Pythagorean theorem: $a^2 + b^2 = c^2$, or in this case, $radius^2 + tangent^2 = distance^2$. \n\n$r^2 + 24^2 = 25^2$\n$r^2 + 576 = 625$\n$r^2 = 625 - 576 = 49$\n$r = \\sqrt{49} = 7$ cm. And that\'s our radius!',
          },
        },
      ],
    },
  ],
};

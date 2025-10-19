export type Formula = {
    name: string;
    category: string;
    formula: string;
    description: string;
};

export const formulas: Formula[] = [
    // Algebra
    {
        name: 'Quadratic Formula',
        category: 'Algebra',
        formula: 'x = [-b ± sqrt(b²-4ac)] / 2a',
        description: 'Solves for x in a quadratic equation of the form ax² + bx + c = 0.'
    },
    {
        name: 'Distance Formula',
        category: 'Algebra',
        formula: 'd = √((x₂ - x₁)² + (y₂ - y₁)²)',
        description: 'Calculates the distance between two points in a Cartesian plane.'
    },
    {
        name: 'Slope-intercept form',
        category: 'Algebra',
        formula: 'y = mx + b',
        description: 'Equation of a straight line, where m is the slope and b is the y-intercept.'
    },
    {
        name: 'Point-slope form',
        category: 'Algebra',
        formula: 'y - y₁ = m(x - x₁)',
        description: 'Equation of a straight line using its slope and a point on the line.'
    },
    {
        name: 'Perfect Square Trinomial (Add)',
        category: 'Algebra',
        formula: '(a + b)² = a² + 2ab + b²',
        description: 'The expansion of the square of a sum.'
    },
    {
        name: 'Perfect Square Trinomial (Subtract)',
        category: 'Algebra',
        formula: '(a - b)² = a² - 2ab + b²',
        description: 'The expansion of the square of a difference.'
    },
    {
        name: 'Difference of Squares',
        category: 'Algebra',
        formula: 'a² - b² = (a - b)(a + b)',
        description: 'A common factorization pattern.'
    },
    {
        name: 'Sum of Cubes',
        category: 'Algebra',
        formula: 'a³ + b³ = (a + b)(a² - ab + b²)',
        description: 'A common factorization pattern for the sum of two cubes.'
    },
    {
        name: 'Difference of Cubes',
        category: 'Algebra',
        formula: 'a³ - b³ = (a - b)(a² + ab + b²)',
        description: 'A common factorization pattern for the difference of two cubes.'
    },

    // Geometry
    {
        name: 'Pythagorean Theorem',
        category: 'Geometry',
        formula: 'a² + b² = c²',
        description: 'Relates the sides of a right-angled triangle, where c is the hypotenuse.'
    },
    {
        name: 'Area of a Triangle',
        category: 'Geometry',
        formula: 'A = (1/2) * b * h',
        description: 'Calculates the area (A) of a triangle with base (b) and height (h).'
    },
    {
        name: 'Area of a Rectangle',
        category: 'Geometry',
        formula: 'A = l * w',
        description: 'Calculates the area (A) of a rectangle with length (l) and width (w).'
    },
    {
        name: 'Area of a Parallelogram',
        category: 'Geometry',
        formula: 'A = b * h',
        description: 'Calculates the area (A) of a parallelogram with base (b) and vertical height (h).'
    },
    {
        name: 'Area of a Circle',
        category: 'Geometry',
        formula: 'A = πr²',
        description: 'Calculates the area (A) of a circle with radius (r).'
    },
    {
        name: 'Circumference of a Circle',
        category: 'Geometry',
        formula: 'C = 2πr',
        description: 'Calculates the circumference (C) of a circle with radius (r).'
    },
    {
        name: 'Volume of a Sphere',
        category: 'Geometry',
        formula: 'V = (4/3) * π * r³',
        description: 'Calculates the volume (V) of a sphere with radius (r).'
    },
    {
        name: 'Surface Area of a Sphere',
        category: 'Geometry',
        formula: 'A = 4πr²',
        description: 'Calculates the surface area (A) of a sphere with radius (r).'
    },
    {
        name: 'Volume of a Cylinder',
        category: 'Geometry',
        formula: 'V = πr²h',
        description: 'Calculates the volume (V) of a cylinder with radius (r) and height (h).'
    },
    {
        name: 'Volume of a Cone',
        category: 'Geometry',
        formula: 'V = (1/3)πr²h',
        description: 'Calculates the volume (V) of a cone with radius (r) and height (h).'
    },

    // Trigonometry
    {
        name: 'Pythagorean Identity',
        category: 'Trigonometry',
        formula: 'sin²(θ) + cos²(θ) = 1',
        description: 'A fundamental trigonometric identity.'
    },
    {
        name: 'Tangent Identity',
        category: 'Trigonometry',
        formula: 'tan(θ) = sin(θ) / cos(θ)',
        description: 'Relates tangent to sine and cosine.'
    },
    {
        name: 'Secant Identity',
        category: 'Trigonometry',
        formula: '1 + tan²(θ) = sec²(θ)',
        description: 'A Pythagorean identity involving tangent and secant.'
    },
    {
        name: 'Cosecant Identity',
        category: 'Trigonometry',
        formula: '1 + cot²(θ) = csc²(θ)',
        description: 'A Pythagorean identity involving cotangent and cosecant.'
    },
    {
        name: 'Law of Sines',
        category: 'Trigonometry',
        formula: 'a/sin(A) = b/sin(B) = c/sin(C)',
        description: 'Relates the sides of a triangle to the sines of their opposite angles.'
    },
    {
        name: 'Law of Cosines',
        category: 'Trigonometry',
        formula: 'c² = a² + b² - 2ab * cos(C)',
        description: 'Relates the lengths of the sides of a triangle to the cosine of one of its angles.'
    },
    {
        name: 'Sine Double Angle',
        category: 'Trigonometry',
        formula: 'sin(2θ) = 2sin(θ)cos(θ)',
        description: 'Expresses the sine of a double angle.'
    },
    {
        name: 'Cosine Double Angle',
        category: 'Trigonometry',
        formula: 'cos(2θ) = cos²(θ) - sin²(θ)',
        description: 'Expresses the cosine of a double angle.'
    },

    // Calculus
    {
        name: 'Power Rule for Derivatives',
        category: 'Calculus',
        formula: 'd/dx(xⁿ) = nxⁿ⁻¹',
        description: 'A fundamental rule for finding the derivative of a variable raised to a power.'
    },
    {
        name: 'Product Rule for Derivatives',
        category: 'Calculus',
        formula: 'd/dx(uv) = u(dv/dx) + v(du/dx)',
        description: 'Used to find the derivative of the product of two functions.'
    },
    {
        name: 'Quotient Rule for Derivatives',
        category: 'Calculus',
        formula: 'd/dx(u/v) = (v(du/dx) - u(dv/dx)) / v²',
        description: 'Used to find the derivative of the quotient of two functions.'
    },
    {
        name: 'Chain Rule for Derivatives',
        category: 'Calculus',
        formula: 'd/dx(f(g(x))) = f\'(g(x)) * g\'(x)',
        description: 'Used to find the derivative of a composite function.'
    },
    {
        name: 'Fundamental Theorem of Calculus',
        category: 'Calculus',
        formula: '∫[a,b] f(x)dx = F(b) - F(a)',
        description: 'Connects the concepts of differentiating a function and integrating a function.'
    },
    {
        name: 'Integration by Parts',
        category: 'Calculus',
        formula: '∫u dv = uv - ∫v du',
        description: 'A technique for finding the integral of a product of functions.'
    },

    // Statistics
    {
        name: 'Mean (Average)',
        category: 'Statistics',
        formula: 'μ = (Σxᵢ) / n',
        description: 'Calculates the average of a set of numbers.'
    },
    {
        name: 'Standard Deviation',
        category: 'Statistics',
        formula: 'σ = √[Σ(xᵢ - μ)² / N]',
        description: 'Measures the amount of variation or dispersion of a set of values.'
    },
    {
        name: 'Simple Probability',
        category: 'Statistics',
        formula: 'P(A) = (Favorable Outcomes) / (Total Outcomes)',
        description: 'Calculates the likelihood of an event occurring.'
    },
    {
        name: 'Bayes\' Theorem',
        category: 'Statistics',
        formula: 'P(A|B) = [P(B|A) * P(A)] / P(B)',
        description: 'Describes the probability of an event based on prior knowledge of conditions that might be related to the event.'
    },
];

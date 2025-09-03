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
    {
        name: 'Slope-intercept form',
        category: 'Algebra',
        formula: 'y = mx + b',
        description: 'Equation of a straight line, where m is the slope and b is the y-intercept.'
    },

    // Geometry
    {
        name: 'Pythagorean Theorem',
        category: 'Geometry',
        formula: 'a² + b² = c²',
        description: 'Relates the sides of a right-angled triangle, where c is the hypotenuse.'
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
        name: 'Area of a Triangle',
        category: 'Geometry',
        formula: 'A = (1/2) * b * h',
        description: 'Calculates the area (A) of a triangle with base (b) and height (h).'
    },
    {
        name: 'Volume of a Sphere',
        category: 'Geometry',
        formula: 'V = (4/3) * π * r³',
        description: 'Calculates the volume (V) of a sphere with radius (r).'
    },
    {
        name: 'Volume of a Cylinder',
        category: 'Geometry',
        formula: 'V = πr²h',
        description: 'Calculates the volume (V) of a cylinder with radius (r) and height (h).'
    },

    // Trigonometry
    {
        name: 'Sine Identity',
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
];



import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Instagram, Mail } from 'lucide-react';

const features = [
    {
        category: "Core Math Modules",
        items: [
            { name: "Algebra", description: "Interactive tools for solving quadratic equations, performing polynomial operations (addition, subtraction), and finding integer factorizations. Includes a full course on Polynomials and Linear Equations." },
            { name: "Geometry", description: "A suite of interactive simulations to visualize key concepts like the Pythagorean Theorem, circle properties, Thales' Theorem (BPT), Circle Angle theorems, parallel line properties, and triangle similarity." },
            { name: "Trigonometry", description: "An interactive Unit Circle simulator to visualize and understand the relationships between angles and the trigonometric ratios of sine, cosine, and tangent." },
            { name: "Calculus", description: "A workbench for performing differentiation and integration on mathematical expressions with the help of AI." },
            { name: "Probability & Stats", description: "A simple calculator to determine the probability of an event by entering the number of favorable and total outcomes. Results are shown as a percentage, fraction, and decimal." },
            { name: "Linear Algebra", description: "A matrix operations tool that allows for addition, subtraction, and multiplication of matrices of user-defined sizes." },
        ]
    },
    {
        category: "General Tools",
        items: [
            { name: "Graph Plotter", description: "A powerful tool to plot multiple mathematical functions on a single graph. You can also generate equations from natural language descriptions (e.g., 'a wave that gets wider') and instantly plot derivatives and integrals." },
            { name: "Calculator", description: "A straightforward calculator for performing arithmetic operations, which keeps a history of your recent calculations for easy reference." },
            { name: "Formula Library", description: "A searchable library of over 30 common mathematical formulas across Algebra, Geometry, Trigonometry, Calculus, and Statistics." },
        ]
    },
    {
        category: "AI-Powered Features",
        items: [
            { name: "AI Equation Solver", description: "Provides step-by-step solutions for algebra and calculus problems based on the Indian CBSE syllabus." },
            { name: "AI Word Problem Solver", description: "Breaks down complex math word problems into understandable steps and provides a full solution." },
            { name: "AI Error Finder", description: "Upload an image of a handwritten or typed math solution, and the AI will analyze it, identify any errors, and provide a detailed explanation." },
            { name: "AI Math Converter", description: "Converts computer-style math notation (like 'sqrt(x^2)') into formal, beautifully rendered LaTeX that can be copied and used anywhere." },
            { name: "Calculus Physics Solver", description: "Solves physics problems that require the application of calculus, providing detailed, step-by-step explanations." },
            { name: "Partial Differentiation Solver", description: "Handles complex partial differential equations (PDEs) from physics, explaining the method and solution step-by-step." },
            { name: "Test Mode", description: "Generates customized practice tests on various topics with selectable difficulty levels. It includes multiple-choice questions, detailed explanations, and even 'Hard' mode challenges based on famous unsolved math problems." },
        ]
    }
];

export default function About() {
  return (
    <div className="grid gap-6">
        <Card className='text-center'>
            <CardHeader>
                <CardTitle className='text-4xl font-extrabold tracking-tighter'>Welcome to MathLab</CardTitle>
                <CardDescription className='text-lg'>Your all-in-one AI-powered mathematics workspace, a proud creation of HP Labs.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className='max-w-3xl mx-auto text-muted-foreground'>
                    MathLab is a comprehensive web application designed to be the ultimate companion for students, educators, and enthusiasts. From fundamental algebra to advanced calculus, MathLab combines interactive tools, in-depth learning modules, and cutting-edge AI to make learning and exploring mathematics more intuitive, engaging, and accessible than ever before.
                </p>
            </CardContent>
        </Card>

        <Accordion type="multiple" className="w-full" defaultValue={features.map(f => f.category)}>
            {features.map((featureCategory) => (
                <AccordionItem value={featureCategory.category} key={featureCategory.category}>
                    <AccordionTrigger className='text-2xl font-bold'>{featureCategory.category}</AccordionTrigger>
                    <AccordionContent>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                            {featureCategory.items.map((item) => (
                                <Card key={item.name} className='bg-muted/30'>
                                    <CardHeader>
                                        <CardTitle className='text-lg'>{item.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className='text-sm text-muted-foreground'>{item.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>

        <Card>
            <CardHeader>
                <CardTitle className="text-2xl font-bold">Meet the Creators</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/30">
                    <h3 className="text-lg font-semibold">HPkings</h3>
                    <p className="text-sm text-muted-foreground mb-2">Creator of HP Labs</p>
                    <div className="flex items-center gap-4">
                        <a 
                            href="https://www.instagram.com/hpkingsofficial" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                        >
                            <Instagram className="h-4 w-4" />
                            <span>Instagram</span>
                        </a>
                        <a 
                            href="mailto:kinghp734@gmail.com" 
                            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                        >
                            <Mail className="h-4 w-4" />
                            <span>Email</span>
                        </a>
                    </div>
                </div>
                <div className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/30">
                    <h3 className="text-lg font-semibold">Pratham Sharma</h3>
                    <p className="text-sm text-muted-foreground">Senior Developer</p>
                     <p className="mt-2 text-xs text-muted-foreground">Acknowledged for significant contributions and guidance throughout the project.</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}

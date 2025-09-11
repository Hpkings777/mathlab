
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BrainCircuit, Lightbulb, Rocket } from "lucide-react";

const learningContent = [
    {
        title: "Mastering Order of Operations (PEMDAS)",
        icon: BrainCircuit,
        description: "A fun way to remember the correct order for solving math problems.",
        mnemonic: "Please Excuse My Dear Aunt Sally",
        steps: [
            { title: "P - Parentheses", description: "Always solve what's inside parentheses first. (Like a VIP lounge!)" },
            { title: "E - Exponents", description: "Next, tackle any exponents or square roots. (The power-ups!)" },
            { title: "M & D - Multiplication and Division", description: "Then, work through multiplication and division from left to right. They're best friends and have equal priority." },
            { title: "A & S - Addition and Subtraction", description: "Finally, do all the addition and subtraction from left to right. They're also a pair." }
        ],
        example: "Solve: 10 + (2 * 6)² / 4 - 8"
    },
    {
        title: "Intro to Quadratic Equations",
        icon: Rocket,
        description: "Blast off with the basics of quadratic equations!",
        content: "A quadratic equation is any equation that can be written in the form ax² + bx + c = 0, where a, b, and c are numbers (and 'a' isn't zero). Think of it as the secret formula for parabolas - those cool U-shaped curves. You can solve them using the Quadratic Formula, which is like a master key!"
    }
]

export default function Learn() {
    return (
        <div className="grid gap-6">
            <h1 className="text-3xl font-bold">Learn with MathLab</h1>
            <p className="text-lg text-muted-foreground">Simple, fun, and memorable ways to learn key math concepts. Level up your skills!</p>
            
            <Accordion type="single" collapsible className="w-full">
                {learningContent.map((item, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger className="text-xl">
                            <div className="flex items-center gap-3">
                                <item.icon className="h-6 w-6 text-primary" />
                                {item.title}
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="pl-6 border-l-2 border-primary/50 ml-3">
                            <p className="text-muted-foreground mt-2 mb-4">{item.description}</p>
                            
                            {item.mnemonic && (
                                 <Card className="my-4 bg-muted/50">
                                    <CardHeader>
                                        <CardTitle className="text-lg flex items-center gap-2"><Lightbulb className="h-5 w-5 text-yellow-400" /> Mnemonic</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-2xl font-bold text-center text-primary tracking-tight">{item.mnemonic}</p>
                                    </CardContent>
                                </Card>
                            )}

                            {item.steps && (
                                <div className="space-y-3 mt-4">
                                    {item.steps.map((step, stepIndex) => (
                                        <div key={stepIndex}>
                                            <h4 className="font-semibold">{step.title}</h4>
                                            <p className="text-sm text-muted-foreground">{step.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {item.content && (
                                <p className="mt-2">{item.content}</p>
                            )}
                             {item.example && (
                                <div className="mt-4 p-4 border rounded-md bg-background">
                                    <h4 className="font-semibold mb-2">Example:</h4>
                                    <p className="font-mono text-center bg-muted/30 p-2 rounded-md">{item.example}</p>
                                </div>
                            )}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
}


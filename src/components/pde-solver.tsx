
"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { solvePdeAction } from "@/lib/actions"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"
import { InlineMath, BlockMath } from 'react-katex';
import React from "react";
import MathConverterInline from "./math-converter-inline";

const initialState = {
  solution: "",
  error: null,
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full font-bold">
      {pending ? "Solving..." : "Solve with AI"}
      {pending && <Sparkles className="ml-2 h-4 w-4 animate-spin" />}
    </Button>
  )
}

const MarkdownDisplay = ({ content }: { content: string }) => {
    const parts = content.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$)/g);
  
    return (
      <div className="prose prose-sm dark:prose-invert max-w-none leading-relaxed">
        {parts.map((part, index) => {
          if (part.startsWith('$$') && part.endsWith('$$')) {
            return <BlockMath key={index} math={part.slice(2, -2)} />;
          }
          if (part.startsWith('$') && part.endsWith('$')) {
            return <InlineMath key={index} math={part.slice(1, -1)} />;
          }
          // Basic markdown handling for lists and bold text
          const lines = part.split('\n').map((line, lineIndex) => {
              if (line.startsWith('* ')) {
                  return <li key={lineIndex}>{line.substring(2)}</li>;
              }
              return <React.Fragment key={lineIndex}>{line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}<br/></React.Fragment>;
          });
          
          if (lines.some(l => l.type === 'li')) {
              return <ul key={index} className="list-disc pl-5 my-4">{lines}</ul>
          }
  
          return <p key={index}>{lines}</p>;
        })}
      </div>
    );
  };


export default function PdeSolver() {
  const [state, formAction] = useActionState(solvePdeAction, initialState)

  return (
    <div className="grid gap-6">
       <h1 className="text-3xl font-bold">Partial Differential Equation Solver</h1>
      <p className="text-sm text-muted-foreground">
        Enter a partial differential equation from physics (e.g., the Heat Equation, Wave Equation). The AI will provide a step-by-step solution.
      </p>
      <form action={formAction} className="space-y-4">
        <Textarea
          name="problem"
          placeholder="e.g., Solve the 1D heat equation ∂u/∂t = α(∂²u/∂x²) for a rod of length L with initial temperature f(x) and ends held at 0."
          rows={6}
          required
          className="text-base"
        />
        <SubmitButton />
      </form>

      {state?.error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state?.solution && (
        <div className="space-y-6">
            <div>
                <h3 className="mb-4 text-lg font-semibold">Solution</h3>
                <Card className="bg-muted/50">
                    <CardContent className="p-6">
                        <MarkdownDisplay content={state.solution} />
                    </CardContent>
                </Card>
            </div>
            <MathConverterInline />
        </div>
      )}
    </div>
  )
}

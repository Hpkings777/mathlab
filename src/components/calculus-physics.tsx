
"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { solveCalculusPhysicsProblemAction } from "@/lib/actions"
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


export default function CalculusPhysics() {
  const [state, formAction] = useActionState(solveCalculusPhysicsProblemAction, initialState)

  return (
    <div className="grid gap-6">
       <h1 className="text-3xl font-bold">Calculus Physics Solver</h1>
      <p className="text-sm text-muted-foreground">
        Enter any physics problem that involves calculus (e.g., kinematics with non-constant acceleration, work-energy theorem with variable forces).
      </p>
      <form action={formAction} className="space-y-4">
        <Textarea
          name="problem"
          placeholder="e.g., A particle's velocity is described by v(t) = 3t² + 2t. If it starts at position x=5 at t=0, what is its position at t=4?"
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

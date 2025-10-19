
"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { solveCalculusPhysicsProblemAction } from "@/lib/actions"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';
import React from "react";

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
  return (
    <ReactMarkdown
      remarkPlugins={[remarkMath]}
      components={{
        p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
        h1: ({ node, ...props }) => <h1 className="text-2xl font-bold my-4" {...props} />,
        h2: ({ node, ...props }) => <h2 className="text-xl font-bold my-3" {...props} />,
        h3: ({ node, ...props }) => <h3 className="text-lg font-semibold my-2" {...props} />,
        ul: ({ node, ...props }) => <ul className="list-disc pl-6 my-4" {...props} />,
        ol: ({ node, ...props }) => <ol className="list-decimal pl-6 my-4" {...props} />,
        li: ({ node, ...props }) => <li className="mb-2" {...props} />,
        math: ({ children }) => {
          const math = String(children);
          return <BlockMath math={String.raw`${math}`} />;
        },
        inlineMath: ({ children }) => {
          const math = String(children);
          return <InlineMath math={String.raw`${math}`} />;
        },
      }}
      className="prose prose-sm dark:prose-invert max-w-none"
    >
      {content}
    </ReactMarkdown>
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
        <div>
            <h3 className="mb-4 text-lg font-semibold">Solution</h3>
            <Card className="bg-muted/50">
                <CardContent className="p-6">
                    <MarkdownDisplay content={state.solution} />
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  )
}

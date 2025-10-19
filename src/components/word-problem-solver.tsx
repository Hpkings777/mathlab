
"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { solveWordProblemAction } from "@/lib/actions"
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


export default function WordProblemSolver() {
  const [state, formAction] = useActionState(solveWordProblemAction, initialState)

  return (
    <div className="grid gap-6">
       <h1 className="text-3xl font-bold">AI Word Problem Solver</h1>
      <p className="text-sm text-muted-foreground">
        Enter any math word problem. The AI will break it down and provide a complete step-by-step solution.
      </p>
      <form action={formAction} className="space-y-4">
        <Textarea
          name="problem"
          placeholder="e.g., A train leaves station A at 5 PM traveling at 60 km/h. Another train leaves station B at 7 PM traveling at 90 km/h. If the distance between the stations is 420 km, at what time will they meet?"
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

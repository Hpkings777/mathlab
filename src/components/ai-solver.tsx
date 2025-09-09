"use client"

import { useActionState, useFormStatus } from "react"
import { solveProblemAction } from "@/lib/actions"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';
// Note: The original 'react-katex' library has issues with the latest React versions.
// Using a simple wrapper around KaTeX for better compatibility.
import katex from 'katex';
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

const KatexDisplay = ({ math, block }: { math: string, block: boolean }) => {
    const html = React.useMemo(
        () =>
            katex.renderToString(math, {
                throwOnError: false,
                displayMode: block,
            }),
        [math, block]
    );

    return <span dangerouslySetInnerHTML={{ __html: html }} />;
};


const MarkdownDisplay = ({ content }: { content: string }) => {
  return (
      <ReactMarkdown
          remarkPlugins={[remarkMath]}
          components={{
              p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
              h1: ({ children }) => <h1 className="text-2xl font-bold my-4">{children}</h1>,
              h2: ({ children }) => <h2 className="text-xl font-bold my-3">{children}</h2>,
              h3: ({ children }) => <h3 className="text-lg font-semibold my-2">{children}</h3>,
              ul: ({ children }) => <ul className="list-disc pl-6 my-4">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal pl-6 my-4">{children}</ol>,
              li: ({ children }) => <li className="mb-2">{children}</li>,
              code: ({node, inline, className, children, ...props}) => {
                const match = /language-(\w+)/.exec(className || '')
                if(!inline && match) {
                  return <pre className="bg-muted/50 p-3 rounded-md my-4 overflow-x-auto"><code {...props}>{children}</code></pre>
                }
                
                // Handle math. We need to distinguish between inline and block math.
                // remark-math will pass 'math' for block and 'inlineMath' for inline.
                // We check the node type that react-markdown gives us.
                if (node?.type === 'element' && (node.properties?.className as string[])?.includes('math-display')) {
                    return <KatexDisplay math={String(children)} block={true} />
                }
                 if (node?.type === 'element' && (node.properties?.className as string[])?.includes('math-inline')) {
                   return <KatexDisplay math={String(children)} block={false} />
                }

                return <code className="bg-muted/50 px-1 py-0.5 rounded-sm font-mono" {...props}>{children}</code>
              },
          }}
          className="prose prose-sm dark:prose-invert max-w-none"
      >
          {content}
      </ReactMarkdown>
  );
};


export default function AiSolver() {
  const [state, formAction] = useActionState(solveProblemAction, initialState)

  return (
    <div className="grid gap-6">
      <p className="text-sm text-muted-foreground">
        Enter a basic algebra or calculus problem. The AI will provide a step-by-step solution based on the Indian CBSE syllabus.
      </p>
      <form action={formAction} className="space-y-4">
        <Textarea
          name="problem"
          placeholder="e.g., solve for x in 2x + 5 = 15, or find the derivative of x^2"
          rows={4}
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

"use client"

import { useActionState, useFormStatus } from "react"
import { solveProblemAction } from "@/lib/actions"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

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

// A simple component to render markdown content
const MarkdownDisplay = ({ content }: { content: string }) => {
  // Replace ### headers
  const htmlContent = content
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
    .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italics
    .replace(/`([^`]+)`/g, '<code class="bg-muted text-muted-foreground font-mono text-sm px-1 py-0.5 rounded">$1</code>') // Inline code
    .split('```').map((block, index) => {
        if (index % 2 === 1) { // Code block
            return `<pre class="whitespace-pre-wrap font-mono text-sm bg-background p-4 rounded-md my-4 overflow-x-auto">${block.trim()}</pre>`;
        }
        return block.replace(/\n/g, '<br />');
    }).join('');

  return (
    <div
      className="prose prose-sm dark:prose-invert max-w-none"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
};


export default function AiSolver() {
  const [state, formAction] = useActionState(solveProblemAction, initialState)

  return (
    <div className="grid gap-6">
      <p className="text-sm text-muted-foreground">
        Enter a basic algebra or calculus problem. The AI will provide a step-by-step solution.
      </p>
      <form action={formAction} className="space-y-4">
        <Textarea
          name="problem"
          placeholder="e.g., solve for x in 2x + 5 = 15"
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

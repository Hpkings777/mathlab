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

// A simple component to render the solution with basic formatting
const SolutionDisplay = ({ solution }: { solution: string }) => {
  const blocks = solution.split('```');
  return (
    <div>
      {blocks.map((block, index) => {
        if (index % 2 === 1) {
          // This is a code block
          return (
            <pre key={index} className="whitespace-pre-wrap font-mono text-sm bg-background p-4 rounded-md my-4">
              {block}
            </pre>
          );
        }
        // This is regular text, replace newlines with breaks
        return (
          <p
            key={index}
            className="whitespace-pre-wrap font-sans text-sm"
            dangerouslySetInnerHTML={{ __html: block.replace(/\n/g, '<br />') }}
          />
        );
      })}
    </div>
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
                    <SolutionDisplay solution={state.solution} />
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  )
}

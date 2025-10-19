
"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { convertMathAction } from "@/lib/actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Copy } from "lucide-react";
import { BlockMath } from "react-katex";
import 'katex/dist/katex.min.css';
import { useToast } from "@/hooks/use-toast";


const initialState = {
  solution: "",
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full font-bold">
      {pending ? "Converting..." : "Convert with AI"}
      {pending && <Sparkles className="ml-2 h-4 w-4 animate-spin" />}
    </Button>
  );
}

export default function MathConverter() {
  const [state, formAction] = useActionState(convertMathAction, initialState);
  const { toast } = useToast();
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const handleCopy = () => {
    if (outputRef.current) {
        outputRef.current.select();
        document.execCommand('copy');
        toast({
            title: "Copied to clipboard!",
            description: "The LaTeX code has been copied.",
        });
    }
  };

  return (
    <div className="grid gap-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold">Math Converter</h1>
      <p className="text-sm text-muted-foreground">
        Enter computer-style math notation (e.g., `sqrt(b^2 - 4ac)` or `d/dx (x^2)`) and the AI will convert it to formal LaTeX.
      </p>
      
      <form action={formAction} className="space-y-4">
        <Textarea
          name="math"
          placeholder="e.g., integral from 0 to pi of sin(x) dx"
          rows={4}
          required
          className="text-base font-mono"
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
        <div className="grid gap-4">
            <div>
                <h3 className="mb-2 text-lg font-semibold">Rendered Preview</h3>
                <Card className="bg-muted/50 flex items-center justify-center p-6 min-h-[100px]">
                    <BlockMath math={state.solution} />
                </Card>
            </div>
             <div>
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold">LaTeX Output</h3>
                    <Button variant="ghost" size="sm" onClick={handleCopy}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy
                    </Button>
                </div>
                <Textarea
                    ref={outputRef}
                    readOnly
                    value={state.solution}
                    className="font-mono bg-muted/50 h-32"
                />
            </div>
        </div>
      )}
    </div>
  );
}

    
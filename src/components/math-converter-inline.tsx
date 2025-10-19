
"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { convertMathAction } from "@/lib/actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Copy, Wand2 } from "lucide-react";
import { BlockMath } from "react-katex";
import 'katex/dist/katex.min.css';
import { useToast } from "@/hooks/use-toast";
import { convertMath } from "@/ai/flows/convert-math-flow";

export default function MathConverterInline() {
  const [isPending, startTransition] = useTransition();
  const [input, setInput] = useState('');
  const [result, setResult] = useState({ solution: '', error: '' });
  const { toast } = useToast();
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const handleConvert = () => {
    if (!input.trim()) return;
    startTransition(async () => {
      const res = await convertMath({ math: input });
      if (res.latex) {
        setResult({ solution: res.latex, error: '' });
      } else {
        setResult({ solution: '', error: 'Could not convert the expression.' });
      }
    });
  }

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
    <Card className="bg-background/50 border-dashed">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
                <Wand2 className="text-primary"/>
                Quick LaTeX Converter
            </CardTitle>
        </CardHeader>
      <CardContent className="grid gap-4">
        <p className="text-sm text-muted-foreground">
          Copy any computer-style math from the solution above and paste it here to get the formal LaTeX.
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., d/dx (x^2)"
              required
              className="text-base font-mono"
            />
             <div className="flex flex-col gap-2">
                <Button onClick={handleConvert} disabled={isPending} className="w-full font-bold">
                  {isPending ? "Converting..." : "Convert"}
                  {isPending && <Sparkles className="ml-2 h-4 w-4 animate-spin" />}
                </Button>
                <p className="text-xs text-muted-foreground text-center">Converts to formal LaTeX</p>
             </div>
        </div>


        {result.error && (
            <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{result.error}</AlertDescription>
            </Alert>
        )}

        {result.solution && (
            <div className="grid gap-4">
                <div>
                    <h3 className="mb-2 text-md font-semibold">Preview</h3>
                    <Card className="bg-muted/50 p-4 min-h-[50px]">
                        <BlockMath math={result.solution} />
                    </Card>
                </div>
                 <div>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-md font-semibold">LaTeX Output</h3>
                        <Button variant="ghost" size="sm" onClick={handleCopy}>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy
                        </Button>
                    </div>
                    <Textarea
                        ref={outputRef}
                        readOnly
                        value={result.solution}
                        className="font-mono bg-muted/50 h-24"
                    />
                </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}

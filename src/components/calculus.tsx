
"use client";

import { useState, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Sparkles } from 'lucide-react';
import { differentiateEquation } from '@/ai/flows/differentiate-equation-flow';
import { integrateEquation } from '@/ai/flows/integrate-equation-flow';
import { calculusCourse } from '@/lib/courses/calculus';
import ModulePage from './module-page';

const CalculusTools = () => {
    const [expression, setExpression] = useState('x^3 - 6x^2 + 11x - 6');
    const [isPending, startTransition] = useTransition();
    const [derivativeResult, setDerivativeResult] = useState({ result: '', error: '' });
    const [integralResult, setIntegralResult] = useState({ result: '', error: '' });

    const handleDifferentiate = () => {
        setDerivativeResult({ result: '', error: '' });
        startTransition(async () => {
            const { derivative, error } = await differentiateEquation({ expression });
            if (error) {
                setDerivativeResult({ result: '', error });
            } else {
                setDerivativeResult({ result: derivative, error: '' });
            }
        });
    };

    const handleIntegrate = () => {
        setIntegralResult({ result: '', error: '' });
        startTransition(async () => {
            const { integral, error } = await integrateEquation({ expression });
            if (error) {
                setIntegralResult({ result: '', error });
            } else {
                setIntegralResult({ result: integral, error: '' });
            }
        });
    };


    return (
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Calculus Workbench</CardTitle>
                    <CardDescription>Enter a mathematical expression involving 'x' to find its derivative or integral.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <Textarea
                        value={expression}
                        onChange={(e) => setExpression(e.target.value)}
                        placeholder="e.g., 3x^2 + sin(x)"
                        rows={3}
                        className="font-mono text-base"
                    />
                    <p className="text-sm text-muted-foreground">
                        Example: <span className="font-mono">3x^2 + sin(x)</span>
                    </p>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Derivative Calculator</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button onClick={handleDifferentiate} disabled={isPending || !expression} className="w-full">
                            {isPending ? "Calculating..." : "Differentiate"}
                            {isPending && <Sparkles className="ml-2 h-4 w-4 animate-spin" />}
                        </Button>
                        {derivativeResult.error && (
                            <Alert variant="destructive">
                                <AlertDescription>{derivativeResult.error}</AlertDescription>
                            </Alert>
                        )}
                        {derivativeResult.result && (
                            <div className="mt-4 rounded-lg bg-muted/50 p-4">
                                <p className="text-sm text-muted-foreground">dy/dx</p>
                                <p className="font-mono text-center text-lg">{derivativeResult.result}</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Integral Calculator</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button onClick={handleIntegrate} disabled={isPending || !expression} className="w-full">
                            {isPending ? "Calculating..." : "Integrate"}
                            {isPending && <Sparkles className="ml-2 h-4 w-4 animate-spin" />}
                        </Button>
                        {integralResult.error && (
                            <Alert variant="destructive">
                                <AlertDescription>{integralResult.error}</AlertDescription>
                            </Alert>
                        )}
                        {integralResult.result && (
                            <div className="mt-4 rounded-lg bg-muted/50 p-4">
                                <p className="text-sm text-muted-foreground">∫ f(x) dx</p>
                                <p className="font-mono text-center text-lg">{integralResult.result}</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default function Calculus() {
  return (
    <ModulePage
        title="Calculus"
        tool={<CalculusTools />}
        course={calculusCourse}
        defaultTab='tools'
        toolTitle='Tools'
    />
  );
}

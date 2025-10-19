
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { probabilityCourse } from '@/lib/courses/probability';
import ModulePage from './module-page';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dice6 } from 'lucide-react';

function toFraction(decimal: number): string {
    if (decimal === 0) return '0';
    if (decimal === 1) return '1';

    let tolerance = 1.0E-6;
    let h1 = 1, h2 = 0;
    let k1 = 0, k2 = 1;
    let b = decimal;

    do {
        let a = Math.floor(b);
        let aux = h1; h1 = a * h1 + h2; h2 = aux;
        aux = k1; k1 = a * k1 + k2; k2 = aux;
        b = 1 / (b - a);
    } while (Math.abs(decimal - h1 / k1) > decimal * tolerance);

    return `${h1}/${k1}`;
}


const ProbabilityCalculator = () => {
    const [favorable, setFavorable] = useState(1);
    const [total, setTotal] = useState(6);

    const { probability, error } = useMemo(() => {
        const fav = Number(favorable);
        const tot = Number(total);

        if (tot <= 0) {
            return { probability: 0, error: 'Total outcomes must be greater than zero.' };
        }
        if (fav < 0) {
            return { probability: 0, error: 'Favorable outcomes cannot be negative.' };
        }
        if (fav > tot) {
            return { probability: 0, error: 'Favorable outcomes cannot exceed total outcomes.' };
        }
        return { probability: tot > 0 ? fav / tot : 0, error: null };
    }, [favorable, total]);

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Dice6 className="w-10 h-10 text-primary" />
                    <div>
                        <CardTitle>Basic Probability Calculator</CardTitle>
                        <CardDescription>Calculate the probability of a single event.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="favorable">Number of Favorable Outcomes</Label>
                        <Input
                            id="favorable"
                            type="number"
                            value={favorable}
                            onChange={(e) => setFavorable(Number(e.target.value))}
                            min="0"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="total">Total Number of Outcomes</Label>
                        <Input
                            id="total"
                            type="number"
                            value={total}
                            onChange={(e) => setTotal(Number(e.target.value))}
                            min="1"
                        />
                    </div>
                </div>

                {error ? (
                    <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                ) : (
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <Label>Probability Bar</Label>
                                <span className="font-bold text-primary">{(probability * 100).toFixed(1)}%</span>
                            </div>
                            <Progress value={probability * 100} />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <Card className="bg-muted/50 p-4">
                                <CardTitle className="text-sm font-medium text-muted-foreground">As a Fraction</CardTitle>
                                <p className="text-2xl font-bold font-mono">{toFraction(probability)}</p>
                            </Card>
                             <Card className="bg-muted/50 p-4">
                                <CardTitle className="text-sm font-medium text-muted-foreground">As a Decimal</CardTitle>
                                <p className="text-2xl font-bold font-mono">{probability.toFixed(4)}</p>
                            </Card>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export default function Probability() {
  return (
    <ModulePage
        title="Probability & Statistics"
        tool={<ProbabilityCalculator />}
        course={probabilityCourse}
        defaultTab='tools'
        toolTitle='Tools'
    />
  );
}

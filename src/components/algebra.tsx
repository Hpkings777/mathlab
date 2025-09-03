
"use client";

import { useState, useEffect, useActionState, useTransition } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Sparkles } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useTheme } from 'next-themes';
import { simplifyEquation } from '@/ai/flows/simplify-equation-flow';
import { set } from 'zod';

type DataPoint = {
  x: number;
  y: number | null;
};

type SolverState = {
    roots: string | null;
    data: DataPoint[];
    simplified: string | null;
    error: string | null;
}

const initialSolverState: SolverState = {
    roots: null,
    data: [],
    simplified: null,
    error: null,
}

function QuadraticSolver() {
  const [equation, setEquation] = useState('x^2 - 5x + 6 = 0');
  const [isPending, startTransition] = useTransition();
  const [solverState, setSolverState] = useState<SolverState>(initialSolverState);

  const { theme } = useTheme();

  const [colors, setColors] = useState({
    grid: '#ccc',
    text: '#666',
    line: '#8884d8',
  });

  useEffect(() => {
    // Cannot get computed style on server, so wait for mount
    const gridColor = getComputedStyle(document.documentElement).getPropertyValue('--border');
    const textColor = getComputedStyle(document.documentElement).getPropertyValue('--foreground');
    const lineColor = getComputedStyle(document.documentElement).getPropertyValue('--primary');
    setColors({
        grid: `hsl(${gridColor})`,
        text: `hsl(${textColor})`,
        line: `hsl(${lineColor})`
    });
  }, [theme]);


  const handleSolve = () => {
    startTransition(async () => {
        const result = await simplifyEquation({ equation });
        if(result.error) {
            setSolverState({ ...initialSolverState, error: result.error });
            return;
        }

        if(!result.isQuadratic) {
            setSolverState({ ...initialSolverState, error: 'The provided equation is not a quadratic equation.' });
            return;
        }

        const { a, b, c } = result;

        // --- Root Calculation ---
        let rootsResult = '';
        const discriminant = b * b - 4 * a * c;
        
        if (discriminant > 0) {
            const root1 = ((-b + Math.sqrt(discriminant)) / (2 * a)).toFixed(4);
            const root2 = ((-b - Math.sqrt(discriminant)) / (2 * a)).toFixed(4);
            rootsResult = `This equation has two distinct real roots: x₁ = ${root1} and x₂ = ${root2}`;
        } else if (discriminant === 0) {
            const root = (-b / (2 * a)).toFixed(4);
            rootsResult = `This equation has one real root (a repeated root): x = ${root}`;
        } else {
            const realPart = (-b / (2 * a)).toFixed(4);
            const imaginaryPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(4);
            rootsResult = `This equation has two complex roots: x₁ = ${realPart} + ${imaginaryPart}i and x₂ = ${realPart} - ${imaginaryPart}i`;
        }

        // --- Plotting ---
        const newData: DataPoint[] = [];
        const range = 10;
        const step = 0.5;

        for (let i = -range; i <= range; i += step) {
            const x = Number(i.toFixed(2));
            const y = a * x * x + b * x + c;
            newData.push({ x, y: Number.isFinite(y) ? Number(y.toFixed(4)) : null });
        }

        setSolverState({
            roots: rootsResult,
            data: newData,
            simplified: result.simplified,
            error: null,
        });
    });
  };
  
  useEffect(() => {
    handleSolve();
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quadratic Equation Solver</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">Enter any algebraic equation. The AI will simplify it and solve for x if it&apos;s a quadratic equation.</p>
        <div className="space-y-2">
            <Label htmlFor="equation">Equation</Label>
            <Textarea 
                id="equation"
                value={equation} 
                onChange={(e) => setEquation(e.target.value)} 
                placeholder="e.g., 2x^2 + 5 = 3x - 2"
                className="font-mono text-base"
                />
        </div>
        <Button onClick={handleSolve} disabled={isPending}>
            {isPending ? "Solving..." : "Solve with AI"}
            {isPending && <Sparkles className="ml-2 h-4 w-4 animate-spin" />}
        </Button>
        {solverState.error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{solverState.error}</AlertDescription>
            </Alert>
        )}
        {solverState.simplified && (
          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">Simplified Equation</p>
            <p className="font-mono text-center text-lg">{solverState.simplified}</p>
          </div>
        )}
        {solverState.roots && (
          <div className="mt-4 rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">Roots</p>
            <p className="font-mono text-center text-lg">{solverState.roots}</p>
          </div>
        )}
        {solverState.data.length > 0 && (
            <div className="h-[300px] w-full pr-4">
                <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={solverState.data}
                    margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke={colors.grid}/>
                    <XAxis dataKey="x" stroke={colors.text} />
                    <YAxis stroke={colors.text} />
                    <Tooltip
                    contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                    }}
                    />
                    <Legend wrapperStyle={{ color: colors.text }} />
                    <Line type="monotone" name="y" dataKey="y" stroke={colors.line} strokeWidth={2} dot={false} />
                    <line x1="50%" y1="0" x2="50%" y2="100%" stroke={colors.grid} />
                    <line x1="0" y1="50%" x2="100%" y2="50%" stroke={colors.grid} />
                </LineChart>
                </ResponsiveContainer>
            </div>
        )}
      </CardContent>
    </Card>
  );
}

function PolynomialOperations() {
    const [polyA, setPolyA] = useState('3x^2 + 2x - 5');
    const [polyB, setPolyB] = useState('x^3 - 4x + 1');
    const [result, setResult] = useState('');

    const parsePolynomial = (str: string): Map<number, number> => {
        const poly = new Map<number, number>();
        // Very basic parser for terms like "+3x^2", "-x", "+5"
        const terms = str.match(/([+-]?\s*\d*(\.\d+)?)?x?(\^(\d+))?/g) || [];
        
        for (let term of terms) {
            if (!term.trim()) continue;

            term = term.replace(/\s/g, '');
            const coeffMatch = term.match(/^[+-]?\d*(\.\d+)?/);
            let coeff = 1;
            if (coeffMatch && coeffMatch[0]) {
                if (coeffMatch[0] === '+') coeff = 1;
                else if (coeffMatch[0] === '-') coeff = -1;
                else coeff = parseFloat(coeffMatch[0]);
            }

            const powerMatch = term.match(/x(\^(\d+))?/);
            let power = 0;
            if (powerMatch) {
                power = powerMatch[2] ? parseInt(powerMatch[2], 10) : 1;
            } else if (term.includes('x')) {
                power = 1;
            }

            if(term.startsWith('x')) coeff = 1;
            if(term.startsWith('+x')) coeff = 1;
            if(term.startsWith('-x')) coeff = -1;

            poly.set(power, (poly.get(power) || 0) + coeff);
        }
        return poly;
    };
    
    const formatPolynomial = (poly: Map<number, number>): string => {
        if (poly.size === 0) return "0";
        return Array.from(poly.entries())
            .sort((a, b) => b[0] - a[0])
            .map(([power, coeff]) => {
                if (coeff === 0) return '';
                const sign = coeff > 0 ? '+' : '-';
                const absCoeff = Math.abs(coeff);
                const coeffStr = absCoeff === 1 && power !== 0 ? '' : absCoeff;
                if (power === 0) return ` ${sign} ${coeffStr}`;
                if (power === 1) return ` ${sign} ${coeffStr}x`;
                return ` ${sign} ${coeffStr}x^${power}`;
            })
            .join('').trim().replace(/^\+\s*/, '');
    };
    
    const handleOperation = (op: 'add' | 'subtract') => {
        const p1 = parsePolynomial(polyA);
        const p2 = parsePolynomial(polyB);
        const resultPoly = new Map<number, number>();

        p1.forEach((coeff, power) => resultPoly.set(power, (resultPoly.get(power) || 0) + coeff));
        p2.forEach((coeff, power) => {
            const sign = op === 'add' ? 1 : -1;
            resultPoly.set(power, (resultPoly.get(power) || 0) + sign * coeff);
        });

        setResult(formatPolynomial(resultPoly));
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Polynomial Operations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-muted-foreground">Add and subtract polynomials. Use standard notation like `3x^2 + 2x - 5`.</p>
                <div className="space-y-2">
                    <Label htmlFor="polyA">Polynomial A</Label>
                    <Input id="polyA" value={polyA} onChange={(e) => setPolyA(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="polyB">Polynomial B</Label>
                    <Input id="polyB" value={polyB} onChange={(e) => setPolyB(e.target.value)} />
                </div>
                <div className="flex gap-2">
                    <Button onClick={() => handleOperation('add')}>Add</Button>
                    <Button onClick={() => handleOperation('subtract')}>Subtract</Button>
                </div>
                {result && (
                    <div className="mt-4 rounded-lg bg-muted p-4">
                        <p className="font-mono text-center text-lg">{result}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

function Factorization() {
    const [number, setNumber] = useState(144);
    const [factors, setFactors] = useState('');

    const findFactors = () => {
        let n = number;
        if (n <= 1) {
            setFactors('Enter a number greater than 1.');
            return;
        }
        const primeFactors = [];
        for (let i = 2; i * i <= n; i++) {
            while (n % i === 0) {
                primeFactors.push(i);
                n /= i;
            }
        }
        if (n > 1) {
            primeFactors.push(n);
        }
        setFactors(primeFactors.join(' × '));
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Integer Factorization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-muted-foreground">Find the prime factors of an integer.</p>
                <div className="flex items-center gap-2">
                    <Input type="number" value={number} onChange={e => setNumber(parseInt(e.target.value, 10))} className="w-40"/>
                    <Button onClick={findFactors}>Factorize</Button>
                </div>
                {factors && (
                    <div className="mt-4 rounded-lg bg-muted p-4">
                        <p className="font-mono text-center text-lg">{number} = {factors}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}


export default function Algebra() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">Algebra</h1>
      <Tabs defaultValue="solver">
        <TabsList>
          <TabsTrigger value="solver">Quadratic Solver</TabsTrigger>
          <TabsTrigger value="polynomials">Polynomials</TabsTrigger>
          <TabsTrigger value="factorization">Factorization</TabsTrigger>
        </TabsList>
        <TabsContent value="solver">
          <QuadraticSolver />
        </TabsContent>
        <TabsContent value="polynomials">
          <PolynomialOperations />
        </TabsContent>
        <TabsContent value="factorization">
          <Factorization />
        </TabsContent>
      </Tabs>
    </div>
  );
}

    


"use client";

import { useState, useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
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
import { analyzeGraphEquation } from '@/ai/flows/analyze-graph-equation-flow';
import { generateGraphEquation } from '@/ai/flows/generate-graph-equation-flow';
import { Loader2, Plus, Sparkles, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { z } from 'zod';

const AnalyzeGraphEquationInputSchema = z.object({
  equation: z.string().describe('The user-provided mathematical equation string (e.g., "sin(x)", "x^2 + 5").'),
});
export type AnalyzeGraphEquationInput = z.infer<typeof AnalyzeGraphEquationInputSchema>;

const AnalyzeGraphEquationOutputSchema = z.object({
  jsExpression: z.string().nullable().describe('The valid JavaScript expression to be evaluated for plotting. It should use the Math object for functions (e.g., "Math.sin(x)"). Null if not a valid explicit function of x.'),
  description: z.string().describe('A brief, one-sentence, user-friendly description of the function\'s behavior.'),
  error: z.string().optional().describe('An error message if the equation is invalid or not supported.'),
});
export type AnalyzeGraphEquationOutput = z.infer<typeof AnalyzeGraphEquationOutputSchema>;


type DataPoint = {
  x: number;
  [key: string]: number | null; // y-values for each function
};

type Equation = {
  id: string;
  raw: string;
  func: ((x: number) => number | null) | null;
  description: string;
  color: string;
  error?: string;
  isLoading: boolean;
};

const chartColors = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export default function GraphPlotter() {
  const [equations, setEquations] = useState<Equation[]>([]);
  const [data, setData] = useState<DataPoint[]>([]);
  const [isPending, startTransition] = useTransition();
  const [isGenerating, startGenerating] = useTransition();
  const [aiDescription, setAiDescription] = useState('');
  const { toast } = useToast();

  const getNewColor = () => chartColors[equations.length % chartColors.length];

  const addEquation = (raw = '') => {
    const newId = `eq-${Date.now()}`;
    const newColor = getNewColor();
    const newEquation = { id: newId, raw, func: null, description: '', color: newColor, isLoading: false };
    setEquations(current => [...current, newEquation]);
    return newEquation;
  };

  useEffect(() => {
    if (equations.length === 0) {
      const newEq = addEquation('x^2');
      processSingleEquation(newEq.id, 'x^2');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const removeEquation = (id: string) => {
    setEquations(equations.filter(eq => eq.id !== id));
  };

  const updateEquationRaw = (id: string, newRaw: string) => {
    setEquations(equations.map(eq => (eq.id === id ? { ...eq, raw: newRaw, error: undefined } : eq)));
  };

  const processSingleEquation = async (id: string, eqRaw: string) => {
    setEquations(current => current.map(e => e.id === id ? { ...e, isLoading: true } : e));
    try {
        const analysis = await analyzeGraphEquation({ equation: eqRaw });
        if (analysis.error || !analysis.jsExpression) {
            setEquations(current => current.map(e => e.id === id ? { ...e, func: null, description: analysis.description, error: analysis.error || "AI couldn't parse the equation.", isLoading: false } : e));
            return false;
        }
        const func = new Function('x', `try { return ${analysis.jsExpression}; } catch (e) { return null; }`) as (x: number) => number | null;
        setEquations(current => current.map(e => e.id === id ? { ...e, raw: eqRaw, func, description: analysis.description, error: undefined, isLoading: false } : e));
        return true;
    } catch (error) {
        toast({ title: 'Error Analyzing Equation', description: 'An unexpected error occurred.', variant: 'destructive' });
        setEquations(current => current.map(e => e.id === id ? { ...e, func: null, description: '', error: 'Failed to analyze.', isLoading: false } : e));
        return false;
    }
  };
  
  useEffect(() => {
    const validEquations = equations.filter(eq => eq.func !== null) as (Equation & {func: NonNullable<Equation['func']>})[];
    if (validEquations.length === 0) {
      setData([]);
      return;
    };
    generatePlotData(validEquations);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [equations]);


  const generatePlotData = (validEquations: (Equation & {func: NonNullable<Equation['func']>})[]) => {
    const newData: DataPoint[] = [];
    for (let i = -10; i <= 10; i += 0.25) {
      const x = Number(i.toFixed(2));
      const dataPoint: DataPoint = { x };

      validEquations.forEach(eq => {
        try {
          const result = eq.func(x);
          if (typeof result === 'number' && isFinite(result)) {
            dataPoint[eq.id] = Number(result.toFixed(4));
          } else {
            dataPoint[eq.id] = null;
          }
        } catch (e) {
          dataPoint[eq.id] = null;
        }
      });
      newData.push(dataPoint);
    }
    setData(newData);
  };
  
  const handleProcessAll = () => {
    startTransition(() => {
      equations.forEach(eq => {
        if (eq.raw.trim()) {
          processSingleEquation(eq.id, eq.raw);
        }
      });
    });
  };

  const handleGenerateFromAI = () => {
    if(!aiDescription.trim()) return;
    startGenerating(async () => {
      let newEqId = `eq-${Date.now()}`;
      // Add a temporary equation to show loading state
      setEquations(current => [...current, { id: newEqId, raw: '', func: null, description: '', color: getNewColor(), isLoading: true }]);

      try {
        const genResult = await generateGraphEquation({ description: aiDescription });
        if (genResult.error || !genResult.equation) {
          toast({ title: 'AI Generation Failed', description: genResult.error || 'Could not generate an equation from the description.', variant: 'destructive'});
          setEquations(current => current.filter(eq => eq.id !== newEqId));
          return;
        }

        // Now process the generated equation
        const success = await processSingleEquation(newEqId, genResult.equation);
        if (success) {
          setAiDescription('');
        } else {
          toast({ title: 'Plotting Failed', description: 'AI generated an equation, but it could not be plotted.', variant: 'destructive'});
           setEquations(current => current.filter(eq => eq.id !== newEqId));
        }
      } catch (error) {
        toast({ title: 'Error', description: 'An unexpected error occurred during AI generation.', variant: 'destructive'});
        setEquations(current => current.filter(eq => eq.id !== newEqId));
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 flex flex-col gap-4">
        <Card>
          <CardContent className="p-4 grid gap-4">
              <div className="space-y-2">
                  <p className="text-sm font-medium text-primary">Generate with AI</p>
                  <div className="flex items-center gap-2">
                      <Input
                          type="text"
                          placeholder="e.g., a u-shaped curve"
                          value={aiDescription}
                          onChange={(e) => setAiDescription(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleGenerateFromAI()}
                          disabled={isGenerating}
                      />
                      <Button onClick={handleGenerateFromAI} disabled={isGenerating || !aiDescription.trim()} size="icon" variant="ghost">
                          {isGenerating ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5 text-primary" />}
                      </Button>
                  </div>
              </div>

              <Separator />

              {equations.map((eq) => (
                  <div key={eq.id} className="grid gap-2">
                      <div className="flex items-center gap-2">
                          <div className="w-2 h-6 rounded-full" style={{ backgroundColor: eq.color }} />
                          <span className="font-mono font-bold text-lg">y =</span>
                          <Input
                              type="text"
                              placeholder="e.g., x^2"
                              value={eq.raw}
                              onChange={(e) => updateEquationRaw(eq.id, e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && processSingleEquation(eq.id, eq.raw)}
                              className="text-base flex-grow font-mono"
                              disabled={isPending || eq.isLoading}
                          />
                          <Button variant="ghost" size="icon" onClick={() => processSingleEquation(eq.id, eq.raw)} disabled={isPending || eq.isLoading}>
                              {eq.isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5 text-primary/80"/>}
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => removeEquation(eq.id)} disabled={isPending}>
                              <Trash2 className="h-4 w-4 text-destructive/80" />
                          </Button>
                      </div>
                      {eq.error && <p className="text-sm text-destructive ml-8">{eq.error}</p>}
                      {eq.description && !eq.error && (
                          <p className="text-sm text-muted-foreground ml-8 flex items-center gap-2">
                              <Sparkles className="h-4 w-4 text-primary/80"/> 
                              {eq.description}
                          </p>
                      )}
                  </div>
              ))}
              <div className="flex items-center gap-4">
                  <Button variant="outline" onClick={() => addEquation()} disabled={isPending}>
                      <Plus className="mr-2 h-4 w-4" /> Add Equation
                  </Button>
              </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="lg:col-span-2 h-[500px] w-full pr-4">
         <Button onClick={handleProcessAll} size="lg" className="w-full font-bold mb-4" disabled={isPending}>
            {isPending ? 'Plotting...' : 'Plot All Graphs'}
            {isPending && <Loader2 className="ml-2 h-5 w-5 animate-spin" />}
          </Button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -10, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))"/>
            <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 5, 10]} stroke="hsl(var(--foreground))" />
            <YAxis stroke="hsl(var(--foreground))" domain={['auto', 'auto']} allowDataOverflow={true} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))',
                color: 'hsl(var(--foreground))'
              }}
              formatter={(value, name) => {
                const eq = equations.find(e => e.id === name);
                return [value, eq?.raw || name];
              }}
            />
            <Legend iconType="plainline" />
            {equations.map(eq => (
              eq.func && <Line
                key={eq.id}
                type="monotone"
                dataKey={eq.id}
                stroke={eq.color}
                strokeWidth={3}
                dot={false}
                name={eq.raw}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}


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

const chartColors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00C49F', '#FFBB28', '#FF8042'];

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

  const updateEquation = (id: string, newRaw: string) => {
    setEquations(equations.map(eq => (eq.id === id ? { ...eq, raw: newRaw, error: undefined } : eq)));
  };

  const processSingleEquation = async (id: string, eqRaw: string) => {
    setEquations(current => current.map(e => e.id === id ? { ...e, isLoading: true } : e));
    try {
        const analysis = await analyzeGraphEquation({ equation: eqRaw });
        if (analysis.error || !analysis.jsExpression) {
            setEquations(current => current.map(e => e.id === id ? { ...e, func: null, description: '', error: analysis.error || "AI couldn't parse the equation.", isLoading: false } : e));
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

  const plotEquations = () => {
    const validEquations = equations.filter(eq => eq.func !== null) as (Equation & {func: NonNullable<Equation['func']>})[];
    if (validEquations.length === 0) {
      setData([]);
      return;
    };
    generatePlotData(validEquations);
  };
  
  useEffect(() => {
    plotEquations();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [equations.map(e => e.func).join(',')]);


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
      const newEq = addEquation('');
      setEquations(current => current.map(e => e.id === newEq.id ? { ...e, isLoading: true } : e));

      try {
        const genResult = await generateGraphEquation({ description: aiDescription });
        if (genResult.error || !genResult.equation) {
          toast({ title: 'AI Generation Failed', description: genResult.error || 'Could not generate an equation from the description.', variant: 'destructive'});
          removeEquation(newEq.id);
          return;
        }

        const success = await processSingleEquation(newEq.id, genResult.equation);
        if (success) {
          setAiDescription('');
        } else {
          toast({ title: 'Plotting Failed', description: 'AI generated an equation, but it could not be plotted.', variant: 'destructive'});
        }
      } catch (error) {
        toast({ title: 'Error', description: 'An unexpected error occurred during AI generation.', variant: 'destructive'});
        removeEquation(newEq.id);
      }
    });
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardContent className="p-6 grid gap-4">
            <div className="space-y-2">
                <p className="text-sm font-medium text-primary">Generate with AI</p>
                <div className="flex items-center gap-2">
                    <Input
                        type="text"
                        placeholder="e.g., a u-shaped curve, a wave that goes up and down"
                        value={aiDescription}
                        onChange={(e) => setAiDescription(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleGenerateFromAI()}
                        disabled={isGenerating}
                    />
                    <Button onClick={handleGenerateFromAI} disabled={isGenerating}>
                        {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                        <span className="ml-2 hidden sm:inline">Generate</span>
                    </Button>
                </div>
            </div>

            <Separator />

            {equations.map((eq) => (
                <div key={eq.id} className="grid gap-2">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full" style={{ backgroundColor: eq.color }} />
                        <span className="font-mono font-bold text-lg">y =</span>
                        <Input
                            type="text"
                            placeholder="e.g., x^2 or sin(x)"
                            value={eq.raw}
                            onChange={(e) => updateEquation(eq.id, e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleProcessAll()}
                            className="text-base flex-grow"
                            disabled={isPending}
                        />
                        <Button variant="ghost" size="icon" onClick={() => processSingleEquation(eq.id, eq.raw)} disabled={isPending || eq.isLoading}>
                            {eq.isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5"/>}
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => removeEquation(eq.id)} disabled={isPending}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                     {eq.error && <p className="text-sm text-destructive ml-16">{eq.error}</p>}
                     {eq.description && !eq.error && (
                        <p className="text-sm text-muted-foreground ml-16 flex items-center gap-2">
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
      
      <Button onClick={handleProcessAll} size="lg" className="w-full font-bold" disabled={isPending}>
          {isPending ? 'Plotting...' : 'Plot All Graphs'}
          {isPending && <Loader2 className="ml-2 h-5 w-5 animate-spin" />}
      </Button>

      <div className="h-[450px] w-full pr-4">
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
                backgroundColor: 'hsl(var(--background))',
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

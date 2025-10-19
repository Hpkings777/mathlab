
"use client";

import { useState, useEffect, useTransition, useCallback } from 'react';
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
import { differentiateEquation } from '@/ai/flows/differentiate-equation-flow';
import { integrateEquation } from '@/ai/flows/integrate-equation-flow';
import { Loader2, Plus, Sparkles, Trash2, RefreshCcw, TrendingUp, AreaChart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Label } from './ui/label';

export type DataPoint = {
  x: number;
  [key: string]: number | null; // y-values for each function
};

export type Equation = {
  id: string;
  raw: string;
  func: ((x: number) => number | null) | null;
  description: string | null;
  color: string;
  error?: string;
  isLoading: boolean;
  correctedEquation?: string | null;
};

const chartColors = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

const defaultXMin = -10;
const defaultXMax = 10;
const defaultYMin = -10;
const defaultYMax = 10;

const getNewColor = (numEquations: number) => chartColors[numEquations % chartColors.length];

interface GraphPlotterProps {
    initialEquations: Equation[];
}

export default function GraphPlotter({ initialEquations }: GraphPlotterProps) {
  const [equations, setEquations] = useState<Equation[]>(initialEquations);
  const [data, setData] = useState<DataPoint[]>([]);
  const [isGenerating, startGenerating] = useTransition();
  const [aiDescription, setAiDescription] = useState('');
  const { toast } = useToast();

  const [xMin, setXMin] = useState(defaultXMin);
  const [xMax, setXMax] = useState(defaultXMax);
  const [yMin, setYMin] = useState(defaultYMin);
  const [yMax, setYMax] = useState(defaultYMax);
  const [isPending, startTransition] = useTransition();

  const addEquation = useCallback((raw = '') => {
    let newId = '';
    setEquations(current => {
      newId = `eq-${Date.now()}`;
      const newColor = getNewColor(current.length);
      const newEquation: Equation = { id: newId, raw, func: null, description: '', color: newColor, isLoading: true };
      return [...current, newEquation];
    });
    return newId;
  }, []);
  
  const processSingleEquation = useCallback((id: string, eqRaw: string) => {
    return new Promise<boolean>((resolve) => {
        startTransition(async () => {
            if (!eqRaw.trim()) {
                setEquations(current => current.filter(e => e.id !== id));
                resolve(true);
                return;
            }
            setEquations(current => current.map(e => e.id === id ? { ...e, isLoading: true } : e));
            try {
                const analysis = await analyzeGraphEquation({ equation: eqRaw });
                if (analysis.error || !analysis.jsExpression) {
                    setEquations(current => current.map(e => e.id === id ? { ...e, func: null, description: analysis.description, error: analysis.error || "AI couldn't parse the equation.", isLoading: false } : e));
                    resolve(false);
                    return;
                }
                const func = new Function('x', `try { return ${analysis.jsExpression}; } catch (e) { return null; }`) as (x: number) => number | null;
                setEquations(current => current.map(e => e.id === id ? { ...e, raw: analysis.correctedEquation || eqRaw, func, description: analysis.description, error: undefined, isLoading: false, correctedEquation: analysis.correctedEquation } : e));
                resolve(true);

            } catch (error) {
                toast({ title: 'Error Analyzing Equation', description: 'An unexpected error occurred.', variant: 'destructive' });
                setEquations(current => current.map(e => e.id === id ? { ...e, func: null, description: '', error: 'Failed to analyze.', isLoading: false } : e));
                resolve(false);
            }
        });
    });
  }, [toast]);
  

  const removeEquation = (id: string) => {
    setEquations(equations.filter(eq => eq.id !== id));
  };

  const updateEquationRaw = (id: string, newRaw: string) => {
    setEquations(equations.map(eq => (eq.id === id ? { ...eq, raw: newRaw, error: undefined, correctedEquation: null } : eq)));
  };
  
  const generatePlotData = useCallback((validEquations: (Equation & {func: NonNullable<Equation['func']>})[]) => {
    const newData: DataPoint[] = [];
    const step = (xMax - xMin) / 400; // Generate 400 points
    for (let i = xMin; i <= xMax; i += step) {
      const x = Number(i.toFixed(4));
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
  }, [xMin, xMax]);
  
  useEffect(() => {
    const validEquations = equations.filter(eq => eq.func !== null) as (Equation & {func: NonNullable<Equation['func']>})[];
    if (validEquations.length === 0) {
      setData([]);
      return;
    };
    generatePlotData(validEquations);
  }, [equations, generatePlotData]);


  
  const handleProcessAll = () => {
      equations.forEach(eq => {
        if (eq.raw.trim() && !eq.func) {
          processSingleEquation(eq.id, eq.raw);
        }
      });
  };

  const handleGenerateFromAI = () => {
    if(!aiDescription.trim()) return;
    startGenerating(async () => {
        const newEqId = addEquation('');
        setEquations(current => current.map(e => e.id === newEqId ? { ...e, isLoading: true } : e));
        
      try {
        const genResult = await generateGraphEquation({ description: aiDescription });
        if (genResult.error || !genResult.equation) {
          toast({ title: 'AI Generation Failed', description: genResult.error || 'Could not generate an equation from the description.', variant: 'destructive'});
          setEquations(current => current.filter(eq => eq.id !== newEqId));
          return;
        }

        setEquations(current => current.map(e => e.id === newEqId ? { ...e, raw: genResult.equation, isLoading: false } : e));
        const success = await processSingleEquation(newEqId!, genResult.equation);
        if (success) {
          setAiDescription('');
        } else {
          toast({ title: 'Plotting Failed', description: 'AI generated an equation, but it could not be plotted. You can try editing it.', variant: 'destructive'});
        }
      } catch (error) {
        toast({ title: 'Error', description: 'An unexpected error occurred during AI generation.', variant: 'destructive'});
        setEquations(current => current.filter(eq => eq.id !== newEqId));
      }
    });
  };
  
  const resetView = () => {
    setXMin(defaultXMin);
    setXMax(defaultXMax);
    setYMin(defaultYMin);
    setYMax(defaultYMax);
  }

  const handleDifferentiate = (expression: string) => {
    startTransition(async () => {
      toast({ title: "Differentiating...", description: expression });
      const { derivative, error } = await differentiateEquation({ expression });
      if (error || !derivative) {
        toast({ title: "Failed to Differentiate", description: error, variant: "destructive" });
      } else {
        const newId = addEquation(derivative);
        await processSingleEquation(newId, derivative);
        toast({ title: "Derivative Plotted", description: `d/dx(${expression}) = ${derivative}`});
      }
    });
  };

  const handleIntegrate = (expression: string) => {
    startTransition(async () => {
      toast({ title: "Integrating...", description: expression });
      const { integral, error } = await integrateEquation({ expression });
      if (error || !integral) {
        toast({ title: "Failed to Integrate", description: error, variant: "destructive" });
      } else {
        // Remove the "+ C" for plotting, assuming C=0
        const plotExpression = integral.replace(/\s*\+\s*C\s*$/, '');
        const newId = addEquation(plotExpression);
        await processSingleEquation(newId, plotExpression);
        toast({ title: "Integral Plotted", description: `∫(${expression})dx = ${integral}`});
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
                          <span className="font-mono font-bold text-lg text-foreground/80">y =</span>
                          <Input
                              type="text"
                              placeholder="e.g., x^2"
                              value={eq.raw}
                              onChange={(e) => updateEquationRaw(eq.id, e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && processSingleEquation(eq.id, eq.raw)}
                              className="text-base flex-grow font-mono"
                              disabled={isPending || eq.isLoading}
                          />
                           <Button variant="ghost" size="icon" onClick={() => handleDifferentiate(eq.raw)} disabled={isPending || !eq.func}>
                              <TrendingUp className="h-4 w-4" />
                          </Button>
                           <Button variant="ghost" size="icon" onClick={() => handleIntegrate(eq.raw)} disabled={isPending || !eq.func}>
                              <AreaChart className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => removeEquation(eq.id)} disabled={isPending}>
                              <Trash2 className="h-4 w-4 text-destructive/80" />
                          </Button>
                      </div>
                      {eq.isLoading && <p className="text-sm text-muted-foreground ml-8 flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Analyzing...</p>}
                      {eq.error && <p className="text-sm text-destructive ml-8">{eq.error}</p>}
                      {eq.correctedEquation && <p className="text-sm text-amber-500 ml-8">Corrected to: <span className='font-mono'>{eq.correctedEquation}</span></p>}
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
        <Card>
            <CardContent className='p-4 grid gap-4'>
                <h3 className='font-semibold'>Graph Controls</h3>
                <div className='grid grid-cols-2 gap-4'>
                    <div className='space-y-2'>
                        <Label htmlFor='xMin'>X Min</Label>
                        <Input id='xMin' type='number' value={xMin} onChange={(e) => setXMin(Number(e.target.value))} />
                    </div>
                     <div className='space-y-2'>
                        <Label htmlFor='xMax'>X Max</Label>
                        <Input id='xMax' type='number' value={xMax} onChange={(e) => setXMax(Number(e.target.value))} />
                    </div>
                     <div className='space-y-2'>
                        <Label htmlFor='yMin'>Y Min</Label>
                        <Input id='yMin' type='number' value={yMin} onChange={(e) => setYMin(Number(e.target.value))} />
                    </div>
                     <div className='space-y-2'>
                        <Label htmlFor='yMax'>Y Max</Label>
                        <Input id='yMax' type='number' value={yMax} onChange={(e) => setYMax(Number(e.target.value))} />
                    </div>
                </div>
                 <Button onClick={resetView} variant="outline"><RefreshCcw className="mr-2 h-4 w-4" />Reset View</Button>
            </CardContent>
        </Card>
      </div>
      
      <div className="lg:col-span-2 h-[600px] w-full pr-4">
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
            <XAxis dataKey="x" type="number" domain={[xMin, xMax]} allowDataOverflow={true} ticks={[xMin, xMin/2, 0, xMax/2, xMax]} stroke="hsl(var(--foreground))" />
            <YAxis stroke="hsl(var(--foreground))" type="number" domain={[yMin, yMax]} allowDataOverflow={true} />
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

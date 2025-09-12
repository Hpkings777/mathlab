
"use client";

import { useEffect, useState } from "react";
import { analyzeGraphEquation } from "@/ai/flows/analyze-graph-equation-flow";
import GraphPlotter, { Equation } from "./graph-plotter";
import { Loader2 } from "lucide-react";

const chartColors = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];
const getNewColor = (numEquations: number) => chartColors[numEquations % chartColors.length];

export default function GraphPlotterWrapper() {
  const [initialEquations, setInitialEquations] = useState<Equation[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function setupInitialEquation() {
      try {
        const analysis = await analyzeGraphEquation({ equation: "x^2" });
        if (analysis.error || !analysis.jsExpression) {
          throw new Error(analysis.error || "Failed to analyze initial equation.");
        }
        
        const func = new Function('x', `try { return ${analysis.jsExpression}; } catch (e) { return null; }`) as (x: number) => number | null;
        
        const initialEq: Equation = {
            id: `eq-${Date.now()}`,
            raw: 'x^2',
            func,
            description: analysis.description,
            color: getNewColor(0),
            isLoading: false,
            error: undefined,
            correctedEquation: analysis.correctedEquation
        };

        setInitialEquations([initialEq]);

      } catch (e) {
        if (e instanceof Error) {
          setError(`Failed to initialize graph plotter: ${e.message}`);
        } else {
          setError("An unknown error occurred during initialization.");
        }
      }
    }
    setupInitialEquation();
  }, []);

  if (error) {
    return <div className="text-destructive text-center p-8">{error}</div>;
  }

  if (!initialEquations) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8 h-[600px]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <h2 className="text-xl font-semibold text-muted-foreground">Initializing Graph Engine...</h2>
      </div>
    );
  }

  return <GraphPlotter initialEquations={initialEquations} />;
}

"use client";

import { useState, useEffect } from 'react';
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
import { useTheme } from 'next-themes';

type DataPoint = {
  x: number;
  y: number | null;
};

export default function GraphPlotter() {
  const [funcStr, setFuncStr] = useState('sin(x)');
  const [data, setData] = useState<DataPoint[]>([]);
  const { toast } = useToast();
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


  const plotFunction = () => {
    try {
      const sanitizedFuncStr = funcStr.toLowerCase()
        // Replace math functions with Math. prefix
        .replace(/\b(sin|cos|tan|sqrt|pow|exp|log|abs)\b/g, 'Math.$1')
        // Replace ^ with ** for exponentiation
        .replace(/\^/g, '**');

      // This is safer than eval but still requires caution.
      // It creates a function that only has access to its own scope and globals.
      const func = new Function('x', `return ${sanitizedFuncStr}`);
      
      const newData: DataPoint[] = [];
      for (let i = -10; i <= 10; i += 0.5) {
        const x = Number(i.toFixed(2));
        let y: number | null = null;
        try {
            const result = func(x);
            if (typeof result === 'number' && isFinite(result)) {
                y = Number(result.toFixed(4));
            }
        } catch (e) {
            // Ignore points where the function is undefined (e.g., log(-1))
        }
        newData.push({ x, y });
      }
      setData(newData);
    } catch (error) {
      toast({
        title: 'Invalid Function',
        description: 'Could not parse the function. Please use standard JavaScript math syntax. e.g., "Math.sin(x)" or "x**2".',
        variant: 'destructive',
      });
      console.error('Plotting error:', error);
    }
  };

  // Plot default function on initial render
  useEffect(() => {
    plotFunction();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="flex flex-grow items-center">
          <span className="mr-2 hidden font-bold sm:inline">y =</span>
          <Input
            type="text"
            placeholder="e.g., x**2 or Math.sin(x)"
            value={funcStr}
            onChange={(e) => setFuncStr(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && plotFunction()}
            className="text-lg"
          />
        </div>
        <Button onClick={plotFunction} size="lg" className="font-bold">
          Plot Graph
        </Button>
      </div>
      <div className="h-[400px] w-full pr-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={colors.grid}/>
            <XAxis dataKey="x" stroke={colors.text} />
            <YAxis stroke={colors.text} domain={['auto', 'auto']} allowDataOverflow={true} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Legend wrapperStyle={{ color: colors.text }} />
            <Line
              type="monotone"
              dataKey="y"
              stroke={colors.line}
              strokeWidth={2}
              dot={false}
              connectNulls
            />
             <CartesianGrid stroke={colors.grid} opacity={0.2} vertical={false} />
             <line x1="50%" y1="0" x2="50%" y2="100%" stroke={colors.grid} />
             <line x1="0" y1="50%" x2="100%" y2="50%" stroke={colors.grid} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

"use client";

import { useState } from 'react';
import { History, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { evaluateExpression } from '@/lib/math-parser';
import { Separator } from './ui/separator';

type Calculation = {
  expression: string;
  result: number;
};

export default function CalculatorComponent() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState<number | string>('');
  const [history, setHistory] = useLocalStorage<Calculation[]>('calc-history', []);
  const { toast } = useToast();

  const handleCalculate = () => {
    if (!expression.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a mathematical expression.',
        variant: 'destructive',
      });
      return;
    }
    try {
      const calculatedResult = evaluateExpression(expression);
      setResult(calculatedResult);
      const newHistoryEntry = { expression, result: calculatedResult };
      setHistory([newHistoryEntry, ...history.slice(0, 9)]);
    } catch (error) {
      setResult('Error');
      toast({
        title: 'Invalid Expression',
        description:
          error instanceof Error ? error.message : 'Please check your expression and try again.',
        variant: 'destructive',
      });
    }
  };

  const handleHistoryClick = (item: Calculation) => {
    setExpression(item.expression);
    setResult(item.result);
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <Input
          type="text"
          placeholder="e.g., (2 + 3) * 4"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCalculate()}
          className="flex-grow text-lg"
        />
        <Button onClick={handleCalculate} size="lg" className="font-bold">
          Calculate
        </Button>
      </div>
      {result !== '' && (
        <div className="rounded-lg bg-muted p-4 text-center">
          <p className="text-sm text-muted-foreground">Result</p>
          <p className="text-3xl font-bold font-headline tracking-tighter">
            {result}
          </p>
        </div>
      )}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center text-lg font-semibold">
            <History className="mr-2 h-5 w-5" />
            History
          </h3>
          {history.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setHistory([])}>
              <Trash2 className="mr-2 h-4 w-4" />
              Clear
            </Button>
          )}
        </div>
        <Separator />
        {history.length > 0 ? (
          <ul className="space-y-2">
            {history.map((item, index) => (
              <li
                key={index}
                className="flex cursor-pointer items-center justify-between rounded-md p-3 transition-colors hover:bg-muted/50"
                onClick={() => handleHistoryClick(item)}
              >
                <span className="text-muted-foreground">{item.expression}</span>
                <span className="font-bold">{item.result}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-4 text-center text-sm text-muted-foreground">
            No calculations yet.
          </p>
        )}
      </div>
    </div>
  );
}

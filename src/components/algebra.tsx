"use client";

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

function QuadraticSolver() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-3);
  const [c, setC] = useState(2);
  const [roots, setRoots] = useState<string | null>(null);

  const solve = () => {
    const discriminant = b * b - 4 * a * c;
    if (discriminant > 0) {
      const root1 = ((-b + Math.sqrt(discriminant)) / (2 * a)).toFixed(4);
      const root2 = ((-b - Math.sqrt(discriminant)) / (2 * a)).toFixed(4);
      setRoots(`The roots are x₁ = ${root1} and x₂ = ${root2}`);
    } else if (discriminant === 0) {
      const root = (-b / (2 * a)).toFixed(4);
      setRoots(`There is one real root: x = ${root}`);
    } else {
      const realPart = (-b / (2 * a)).toFixed(4);
      const imaginaryPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(4);
      setRoots(`The roots are complex: x₁ = ${realPart} + ${imaginaryPart}i and x₂ = ${realPart} - ${imaginaryPart}i`);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quadratic Equation Solver</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">Solve for x in an equation of the form ax² + bx + c = 0.</p>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <Input id="a" type="number" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-20 text-center" />
                <Label htmlFor="a">x² +</Label>
            </div>
             <div className="flex items-center gap-2">
                <Input id="b" type="number" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-20 text-center" />
                <Label htmlFor="b">x +</Label>
            </div>
             <div className="flex items-center gap-2">
                <Input id="c" type="number" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-20 text-center" />
                <Label htmlFor="c">= 0</Label>
            </div>
        </div>
        <Button onClick={solve}>Solve</Button>
        {roots && (
          <div className="mt-4 rounded-lg bg-muted p-4">
            <p className="font-mono text-center text-lg">{roots}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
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
          <Card>
            <CardHeader>
              <CardTitle>Polynomial Operations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Coming soon: Add, subtract, multiply, and divide polynomials.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="factorization">
          <Card>
            <CardHeader>
              <CardTitle>Factorization</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Coming soon: Factor polynomials and integers.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

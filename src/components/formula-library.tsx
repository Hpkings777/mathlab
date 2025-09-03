"use client";

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formulas as allFormulas } from '@/lib/formulas';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function FormulaLibrary() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFormulas = allFormulas.filter(
    (formula) =>
      formula.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      formula.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid gap-6">
      <Input
        type="text"
        placeholder="Search for formulas (e.g., 'Pythagorean' or 'Algebra')"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="text-lg"
      />
      <ScrollArea className="h-[500px] w-full rounded-md border p-4">
        {filteredFormulas.length > 0 ? (
          <div className="space-y-4">
            {filteredFormulas.map((formula) => (
              <div key={formula.name}>
                 <Card className="bg-muted/30">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-lg font-medium">{formula.name}</CardTitle>
                        <Badge variant="secondary">{formula.category}</Badge>
                    </CardHeader>
                    <CardContent>
                        <p className="font-mono text-xl text-primary">{formula.formula}</p>
                        {formula.description && <p className="mt-2 text-sm text-muted-foreground">{formula.description}</p>}
                    </CardContent>
                </Card>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-4 text-center text-sm text-muted-foreground">
            No formulas found.
          </p>
        )}
      </ScrollArea>
    </div>
  );
}

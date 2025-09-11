
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { calculusCourse } from '@/lib/courses/calculus';
import ModulePage from './module-page';

const CalculusTools = () => (
    <Card>
      <CardHeader>
        <CardTitle>Calculus Tools</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Advanced calculus tools are under development. For now, please use the Learn tab!
        </p>
      </CardContent>
    </Card>
);

export default function Calculus() {
  return (
    <ModulePage
        title="Calculus"
        tool={<CalculusTools />}
        course={calculusCourse}
        defaultTab='learn'
        toolTitle='Tools'
    />
  );
}

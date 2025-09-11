
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { probabilityCourse } from '@/lib/courses/probability';
import ModulePage from './module-page';

const ProbabilityTools = () => (
    <Card>
      <CardHeader>
        <CardTitle>Probability Tools</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Interactive probability & statistics tools are under development. For now, please use the Learn tab!
        </p>
      </CardContent>
    </Card>
);

export default function Probability() {
  return (
    <ModulePage
        title="Probability & Statistics"
        tool={<ProbabilityTools />}
        course={probabilityCourse}
        defaultTab='learn'
        toolTitle='Tools'
    />
  );
}


"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { trigonometryCourse } from '@/lib/courses/trigonometry';
import ModulePage from './module-page';

const TrigonometryTools = () => (
    <Card>
      <CardHeader>
        <CardTitle>Trigonometry Tools</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Trigonometry tools are under development. For now, please use the Learn tab!
        </p>
      </CardContent>
    </Card>
);

export default function Trigonometry() {
  return (
    <ModulePage
        title="Trigonometry"
        tool={<TrigonometryTools />}
        course={trigonometryCourse}
        defaultTab='learn'
        toolTitle='Tools'
    />
  );
}

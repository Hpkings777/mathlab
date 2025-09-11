
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { geometryCourse } from '@/lib/courses/geometry';
import ModulePage from './module-page';

const GeometryTools = () => (
    <Card>
      <CardHeader>
        <CardTitle>Geometry Tools</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Interactive geometry tools are under development. For now, please use the Learn tab!
        </p>
      </CardContent>
    </Card>
);

export default function Geometry() {
  return (
    <ModulePage
        title="Geometry"
        tool={<GeometryTools />}
        course={geometryCourse}
        defaultTab='learn'
        toolTitle='Tools'
    />
  );
}

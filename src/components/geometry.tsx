
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { geometryCourse } from '@/lib/courses/geometry';
import ModulePage from './module-page';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';


function PythagoreanTheoremVisualizer() {
    const [a, setA] = useState(60);
    const [b, setB] = useState(80);
    const c = Math.sqrt(a * a + b * b);
    const svgSize = 200;
    const padding = 20;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Pythagorean Theorem Visualizer</CardTitle>
                <CardDescription>a² + b² = c²</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="side-a">Side A: {a.toFixed(0)}</Label>
                        <Slider id="side-a" value={[a]} onValueChange={(val) => setA(val[0])} min={10} max={150} step={1} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="side-b">Side B: {b.toFixed(0)}</Label>
                        <Slider id="side-b" value={[b]} onValueChange={(val) => setB(val[0])} min={10} max={150} step={1} />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 items-center">
                    <div className="w-full h-full flex items-center justify-center bg-muted/30 rounded-md p-4">
                        <svg width="100%" height="100%" viewBox={`0 0 ${svgSize} ${svgSize}`}>
                            <polygon 
                                points={`${padding},${svgSize - padding} ${padding},${svgSize - padding - b} ${padding + a},${svgSize - padding}`} 
                                fill="hsl(var(--primary) / 0.2)" 
                                stroke="hsl(var(--primary))" 
                                strokeWidth="2"
                            />
                            <text x={padding + a / 2} y={svgSize - padding / 2} fontSize="10" fill="hsl(var(--foreground))" textAnchor="middle">a</text>
                            <text x={padding / 2} y={svgSize - padding - b / 2} fontSize="10" fill="hsl(var(--foreground))" textAnchor="start">b</text>
                            <text x={padding + a / 2} y={svgSize - padding - b / 2} fontSize="10" fill="hsl(var(--foreground))" textAnchor="middle" transform={`rotate(${Math.atan(b / a) * -180 / Math.PI}, ${padding + a / 2}, ${svgSize - padding - b / 2})`}>c</text>
                        </svg>
                    </div>
                    <div className="rounded-lg bg-muted p-4 text-center">
                        <p className="text-sm text-muted-foreground">Hypotenuse (c)</p>
                        <p className="text-3xl font-bold tracking-tighter">{c.toFixed(2)}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function CircleProperties() {
    const [radius, setRadius] = useState(5);
    const diameter = radius * 2;
    const circumference = 2 * Math.PI * radius;
    const area = Math.PI * radius * radius;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Circle Properties</CardTitle>
                <CardDescription>Calculate properties based on a circle's radius.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="radius">Radius</Label>
                    <Input id="radius" type="number" value={radius} onChange={(e) => setRadius(Number(e.target.value))} min="0" />
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="rounded-md bg-muted/50 p-3">
                        <p className="text-sm text-muted-foreground">Diameter</p>
                        <p className="text-lg font-semibold">{diameter.toFixed(2)}</p>
                    </div>
                    <div className="rounded-md bg-muted/50 p-3">
                        <p className="text-sm text-muted-foreground">Circumference</p>
                        <p className="text-lg font-semibold">{circumference.toFixed(2)}</p>
                    </div>
                    <div className="rounded-md bg-muted/50 p-3">
                        <p className="text-sm text-muted-foreground">Area</p>
                        <p className="text-lg font-semibold">{area.toFixed(2)}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function TriangleArea() {
    const [base, setBase] = useState(10);
    const [height, setHeight] = useState(5);
    const area = 0.5 * base * height;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Triangle Area Calculator</CardTitle>
                <CardDescription>Area = (1/2) * base * height</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="base">Base</Label>
                        <Input id="base" type="number" value={base} onChange={(e) => setBase(Number(e.target.value))} min="0" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="height">Height</Label>
                        <Input id="height" type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} min="0" />
                    </div>
                </div>
                <div className="rounded-lg bg-muted p-4 text-center">
                    <p className="text-sm text-muted-foreground">Area</p>
                    <p className="text-3xl font-bold tracking-tighter">{area.toFixed(2)}</p>
                </div>
            </CardContent>
        </Card>
    )
}

const GeometryTools = () => (
    <div className='grid gap-6'>
        <PythagoreanTheoremVisualizer />
        <CircleProperties />
        <TriangleArea />
    </div>
);

export default function Geometry() {
  return (
    <ModulePage
        title="Geometry"
        tool={<GeometryTools />}
        course={geometryCourse}
        defaultTab='tools'
        toolTitle='Simulations'
    />
  );
}

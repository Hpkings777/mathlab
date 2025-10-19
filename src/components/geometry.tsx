
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { geometryCourse } from '@/lib/courses/geometry';
import ModulePage from './module-page';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";


function PythagoreanTheoremVisualizer() {
    const [a, setA] = useState(60);
    const [b, setB] = useState(80);
    const c = Math.sqrt(a * a + b * b);
    const svgSize = 300;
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
                        <Slider id="side-a" value={[a]} onValueChange={(val) => setA(val[0])} min={10} max={250} step={1} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="side-b">Side B: {b.toFixed(0)}</Label>
                        <Slider id="side-b" value={[b]} onValueChange={(val) => setB(val[0])} min={10} max={250} step={1} />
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
                            <text x={padding + a / 2} y={svgSize - padding + 15} fontSize="12" fill="hsl(var(--foreground))" textAnchor="middle">a = {a.toFixed(0)}</text>
                            <text x={padding - 15} y={svgSize - padding - b / 2} fontSize="12" fill="hsl(var(--foreground))" textAnchor="end" writingMode="vertical-rl">b = {b.toFixed(0)}</text>
                            <text x={padding + a / 2} y={svgSize - padding - b / 2 - 5} fontSize="12" fill="hsl(var(--foreground))" textAnchor="middle" transform={`rotate(${Math.atan(b / a) * -180 / Math.PI}, ${padding + a / 2}, ${svgSize - padding - b / 2})`}>c</text>
                        </svg>
                    </div>
                    <div className="rounded-lg bg-muted p-4 text-center">
                        <p className="text-sm text-muted-foreground">Hypotenuse (c)</p>
                        <p className="text-4xl font-bold tracking-tighter">{c.toFixed(2)}</p>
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
                 <div className="flex items-center justify-center p-4 bg-muted/30 rounded-md">
                    <svg viewBox="0 0 200 200" className="w-40 h-40">
                        <circle cx="100" cy="100" r={radius * 8} fill="hsl(var(--primary) / 0.2)" stroke="hsl(var(--primary))" strokeWidth="2" />
                        <line x1="100" y1="100" x2={100 + radius * 8} y2="100" stroke="hsl(var(--foreground))" strokeWidth="1.5" />
                        <text x="140" y="95" fontSize="12" fill="hsl(var(--foreground))">r = {radius}</text>
                    </svg>
                </div>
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

function ThalesTheoremVisualizer() {
    const [split, setSplit] = useState(0.5); // 0 to 1
    const tri = { A: {x: 150, y: 20}, B: {x: 20, y: 280}, C: {x: 280, y: 280} };
    const D = { x: tri.A.x - (tri.A.x - tri.B.x) * split, y: tri.A.y - (tri.A.y - tri.B.y) * split };
    const E = { x: tri.A.x - (tri.A.x - tri.C.x) * split, y: tri.A.y - (tri.A.y - tri.C.y) * split };
    const len = (p1: {x:number, y:number}, p2: {x:number, y:number}) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

    const AD = len(tri.A, D);
    const DB = len(D, tri.B);
    const AE = len(tri.A, E);
    const EC = len(E, tri.C);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Thales' Theorem (BPT) Visualizer</CardTitle>
                <CardDescription>If a line parallel to one side of a triangle intersects the other two sides, it divides them proportionally.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="split-slider">Line Position</Label>
                    <Slider id="split-slider" value={[split]} onValueChange={(val) => setSplit(val[0])} min={0.1} max={0.9} step={0.01} />
                </div>
                 <div className="grid md:grid-cols-2 gap-4 items-center">
                    <div className="w-full flex items-center justify-center bg-muted/30 rounded-md p-2 min-h-[300px]">
                        <svg viewBox="0 0 300 300" width="100%" height="100%">
                            <polygon points={`${tri.A.x},${tri.A.y} ${tri.B.x},${tri.B.y} ${tri.C.x},${tri.C.y}`} fill="hsl(var(--primary) / 0.1)" stroke="hsl(var(--primary))" strokeWidth="1" />
                            <line x1={D.x} y1={D.y} x2={E.x} y2={E.y} stroke="hsl(var(--accent))" strokeWidth="2" />
                            {/* Points */}
                            <text x={tri.A.x} y={tri.A.y - 5} fontSize="12" textAnchor="middle">A</text>
                            <text x={tri.B.x - 15} y={tri.B.y + 5} fontSize="12">B</text>
                            <text x={tri.C.x + 10} y={tri.C.y + 5} fontSize="12">C</text>
                            <text x={D.x - 15} y={D.y} fontSize="12">D</text>
                            <text x={E.x + 10} y={E.y} fontSize="12">E</text>
                        </svg>
                    </div>
                     <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-lg">
                        <span className="font-semibold">AD / DB</span>
                        <span>{(AD / DB).toFixed(2)}</span>
                        <span className="font-semibold">AE / EC</span>
                        <span>{(AE / EC).toFixed(2)}</span>
                        <span className="font-semibold text-primary col-span-2 mt-4">Ratio (AD/DB)</span>
                        <span className="font-mono text-2xl col-span-2">{(AD/DB).toFixed(2)}</span>
                        <span className="font-semibold text-primary col-span-2 mt-2">Ratio (AE/EC)</span>
                        <span className="font-mono text-2xl col-span-2">{(AE/EC).toFixed(2)}</span>
                     </div>
                </div>
            </CardContent>
        </Card>
    );
}

function CircleAngleVisualizer() {
    const center = { x: 150, y: 150 };
    const radius = 120;
    const [angleP, setAngleP] = useState(240); // Angle for point P on circumference

    const A = { x: center.x + radius * Math.cos(Math.PI * 4/3), y: center.y + radius * Math.sin(Math.PI * 4/3) };
    const B = { x: center.x + radius * Math.cos(Math.PI * 5/3), y: center.y + radius * Math.sin(Math.PI * 5/3) };
    const P = { x: center.x + radius * Math.cos(angleP * Math.PI / 180), y: center.y + radius * Math.sin(angleP * Math.PI / 180) };

    const angleAOB = 60; // Fixed angle for AOB
    const angleAPB = useMemo(() => {
        const angle = Math.atan2(A.y-P.y, A.x-P.x) - Math.atan2(B.y-P.y, B.x-P.x);
        return Math.abs(angle * 180 / Math.PI);
    }, [P, A, B]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Circle Angle Theorem</CardTitle>
                <CardDescription>Angle subtended by an arc at the center is double the angle at the circumference.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="angle-p-slider">Point P Position: {angleP.toFixed(0)}°</Label>
                    <Slider id="angle-p-slider" value={[angleP]} onValueChange={(val) => setAngleP(val[0])} min={0} max={239} step={1} />
                </div>
                <div className="grid md:grid-cols-2 gap-4 items-center">
                    <div className="w-full flex items-center justify-center bg-muted/30 rounded-md p-2 min-h-[300px]">
                        <svg viewBox="0 0 300 300">
                            <circle cx={center.x} cy={center.y} r={radius} fill="none" stroke="hsl(var(--border))" />
                            {/* Center angle */}
                            <path d={`M ${A.x} ${A.y} L ${center.x} ${center.y} L ${B.x} ${B.y}`} stroke="hsl(var(--primary))" strokeWidth="1.5" fill="hsl(var(--primary) / 0.2)" />
                            {/* Circumference angle */}
                            <path d={`M ${A.x} ${A.y} L ${P.x} ${P.y} L ${B.x} ${B.y}`} stroke="hsl(var(--accent))" strokeWidth="1.5" fill="hsl(var(--accent) / 0.2)" />
                            {/* Points */}
                            <text x={A.x - 10} y={A.y + 10} fontSize="12">A</text>
                            <text x={B.x + 10} y={B.y + 10} fontSize="12">B</text>
                            <text x={P.x} y={P.y - 10} fontSize="12" textAnchor="middle">P</text>
                            <text x={center.x} y={center.y + 5} fontSize="12" textAnchor="middle">O</text>
                        </svg>
                    </div>
                     <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-lg">
                        <span className="font-semibold">Center Angle (∠AOB)</span>
                        <span className="font-mono text-primary text-xl">{angleAOB.toFixed(1)}°</span>
                        <span className="font-semibold">Circ. Angle (∠APB)</span>
                        <span className="font-mono text-accent text-xl">{angleAPB.toFixed(1)}°</span>
                        <span className="font-semibold col-span-2 mt-4">Center Angle / Circ. Angle</span>
                        <span className="font-mono col-span-2 text-3xl font-bold">{(angleAOB / angleAPB).toFixed(2)}</span>
                     </div>
                </div>
            </CardContent>
        </Card>
    );
}

function ParallelLinesVisualizer() {
    const [hoveredAngle, setHoveredAngle] = useState<string | null>(null);

    const angles = { a1: 70, a2: 110, a3: 70, a4: 110, b1: 70, b2: 110, b3: 70, b4: 110 };
    const relations: {[key: string]: string[]} = {
        a1: ['a3', 'b1', 'b3'],
        a2: ['a4', 'b2', 'b4'],
        a3: ['a1', 'b1', 'b3'],
        a4: ['a2', 'b2', 'b4'],
        b1: ['b3', 'a1', 'a3'],
        b2: ['b4', 'a2', 'a4'],
        b3: ['b1', 'a1', 'a3'],
        b4: ['b2', 'a2', 'a4'],
    };

    const isRelated = (angle: string) => hoveredAngle && relations[hoveredAngle]?.includes(angle);

    const AngleText = ({ id, x, y }: { id: string, x: number, y: number }) => (
        <text
            x={x} y={y} fontSize="16" fontWeight={isRelated(id) || hoveredAngle === id ? "bold" : "normal"}
            fill={isRelated(id) || hoveredAngle === id ? "hsl(var(--primary))" : "hsl(var(--foreground))"}
            onMouseEnter={() => setHoveredAngle(id)} onMouseLeave={() => setHoveredAngle(null)}
            className="cursor-pointer transition-all"
        >{angles[id as keyof typeof angles]}°</text>
    );

    return (
        <Card>
            <CardHeader>
                <CardTitle>Parallel Lines Properties</CardTitle>
                <CardDescription>Hover over an angle to see its corresponding, alternate, and vertically opposite angles.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="bg-muted/30 rounded-md p-4 flex justify-center min-h-[250px]">
                    <svg viewBox="0 0 250 200">
                        <line x1="0" y1="50" x2="250" y2="50" stroke="hsl(var(--foreground))" strokeWidth="1.5" />
                        <line x1="0" y1="150" x2="250" y2="150" stroke="hsl(var(--foreground))" strokeWidth="1.5" />
                        <line x1="60" y1="10" x2="190" y2="190" stroke="hsl(var(--accent))" strokeWidth="2" />
                        
                        <AngleText id="a1" x="80" y="45" />
                        <AngleText id="a2" x="120" y="45" />
                        <AngleText id="a3" x="120" y="80" />
                        <AngleText id="a4" x="80" y="80" />

                        <AngleText id="b1" x="135" y="145" />
                        <AngleText id="b2" x="175" y="145" />
                        <AngleText id="b3" x="175" y="180" />
                        <AngleText id="b4" x="135" y="180" />
                    </svg>
                </div>
            </CardContent>
        </Card>
    );
}

function SimilarityVisualizer() {
    const [scale, setScale] = useState(1.5);
    const baseTri = { A: {x: 20, y: 80}, B: {x: 80, y: 80}, C: {x: 50, y: 20} };

    const scaledTri = {
        A: { x: 100 + baseTri.A.x * scale, y: 100 - (100 - baseTri.A.y) * scale },
        B: { x: 100 + baseTri.B.x * scale, y: 100 - (100 - baseTri.B.y) * scale },
        C: { x: 100 + baseTri.C.x * scale, y: 100 - (100 - baseTri.C.y) * scale },
    };
    
    const len = (p1: {x:number, y:number}, p2: {x:number, y:number}) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

    const sides1 = { ab: len(baseTri.A, baseTri.B), bc: len(baseTri.B, baseTri.C), ca: len(baseTri.C, baseTri.A) };
    const sides2 = { ab: len(scaledTri.A, scaledTri.B), bc: len(scaledTri.B, scaledTri.C), ca: len(scaledTri.C, scaledTri.A) };
    
    const angle = (p1:any, p2:any, p3:any) => {
        const a = len(p2, p3);
        const b = len(p1, p3);
        const c = len(p1, p2);
        return Math.acos((b*b + c*c - a*a) / (2*b*c)) * 180 / Math.PI;
    };

    const angles1 = { a: angle(baseTri.B, baseTri.C, baseTri.A), b: angle(baseTri.A, baseTri.C, baseTri.B), c: angle(baseTri.A, baseTri.B, baseTri.C) };
    const angles2 = { a: angle(scaledTri.B, scaledTri.C, scaledTri.A), b: angle(scaledTri.A, scaledTri.C, scaledTri.B), c: angle(scaledTri.A, scaledTri.B, scaledTri.C) };

    return (
        <Card>
            <CardHeader><CardTitle>Triangle Similarity</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="scale-slider">Scale Factor: {scale.toFixed(2)}x</Label>
                    <Slider id="scale-slider" value={[scale]} onValueChange={(val) => setScale(val[0])} min={0.5} max={2.5} step={0.05} />
                </div>
                 <div className="w-full flex items-center justify-center bg-muted/30 rounded-md p-2 min-h-[150px]">
                    <svg viewBox="0 0 350 150">
                        <polygon points={`${baseTri.A.x},${baseTri.A.y} ${baseTri.B.x},${baseTri.B.y} ${baseTri.C.x},${baseTri.C.y}`} fill="hsl(var(--primary) / 0.2)" stroke="hsl(var(--primary))" />
                        <polygon points={`${scaledTri.A.x},${scaledTri.A.y} ${scaledTri.B.x},${scaledTri.B.y} ${scaledTri.C.x},${scaledTri.C.y}`} fill="hsl(var(--accent) / 0.2)" stroke="hsl(var(--accent))" />
                    </svg>
                 </div>
                 <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <h4 className="font-bold text-primary mb-2">Triangle 1</h4>
                        <p>Sides: {sides1.ab.toFixed(0)}, {sides1.bc.toFixed(0)}, {sides1.ca.toFixed(0)}</p>
                        <p>Angles: {angles1.a.toFixed(0)}°, {angles1.b.toFixed(0)}°, {angles1.c.toFixed(0)}°</p>
                    </div>
                     <div>
                        <h4 className="font-bold text-accent mb-2">Triangle 2</h4>
                        <p>Sides: {sides2.ab.toFixed(0)}, {sides2.bc.toFixed(0)}, {sides2.ca.toFixed(0)}</p>
                        <p>Angles: {angles2.a.toFixed(0)}°, {angles2.b.toFixed(0)}°, {angles2.c.toFixed(0)}°</p>
                    </div>
                     <div className="col-span-2">
                        <h4 className="font-bold mt-2 mb-1">Side Ratios (T2 / T1)</h4>
                        <p className="font-mono">
                            {(sides2.ab / sides1.ab).toFixed(2)}, {(sides2.bc / sides1.bc).toFixed(2)}, {(sides2.ca / sides1.ca).toFixed(2)}
                        </p>
                    </div>
                 </div>
            </CardContent>
        </Card>
    );
}

const SimulationCard = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:border-primary transition-colors h-full flex flex-col">
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center text-muted-foreground">
                Click to open simulation
            </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        {children}
      </DialogContent>
    </Dialog>
  );

const GeometryTools = () => (
    <div className='grid md:grid-cols-2 gap-6'>
        <Dialog>
            <DialogTrigger asChild>
                <Card className="cursor-pointer hover:border-primary transition-colors h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Pythagorean Theorem Visualizer</CardTitle>
                    </CardHeader>
                     <CardContent className="flex-grow flex items-center justify-center text-muted-foreground">
                        <p>a² + b² = c²</p>
                    </CardContent>
                </Card>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Pythagorean Theorem Visualizer</DialogTitle>
              </DialogHeader>
              <PythagoreanTheoremVisualizer />
            </DialogContent>
        </Dialog>
        <Dialog>
            <DialogTrigger asChild>
                <Card className="cursor-pointer hover:border-primary transition-colors h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Circle Properties</CardTitle>
                    </CardHeader>
                     <CardContent className="flex-grow flex items-center justify-center text-muted-foreground">
                        <p>Radius, Diameter, Area...</p>
                    </CardContent>
                </Card>
            </DialogTrigger>
            <DialogContent className="max-w-xl">
              <DialogHeader>
                <DialogTitle>Circle Properties</DialogTitle>
              </DialogHeader>
              <CircleProperties />
            </DialogContent>
        </Dialog>
        <Dialog>
            <DialogTrigger asChild>
                <Card className="cursor-pointer hover:border-primary transition-colors h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Thales' Theorem (BPT) Visualizer</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow flex items-center justify-center text-muted-foreground">
                        <p>Proportional sides</p>
                    </CardContent>
                </Card>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Thales' Theorem (BPT) Visualizer</DialogTitle>
              </DialogHeader>
              <ThalesTheoremVisualizer />
            </DialogContent>
        </Dialog>
        <Dialog>
            <DialogTrigger asChild>
                <Card className="cursor-pointer hover:border-primary transition-colors h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Circle Angle Theorem</CardTitle>
                    </CardHeader>
                     <CardContent className="flex-grow flex items-center justify-center text-muted-foreground">
                        <p>Center vs. Circumference</p>
                    </CardContent>
                </Card>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Circle Angle Theorem</DialogTitle>
              </DialogHeader>
              <CircleAngleVisualizer />
            </DialogContent>
        </Dialog>
         <Dialog>
            <DialogTrigger asChild>
                <Card className="cursor-pointer hover:border-primary transition-colors h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Parallel Lines Properties</CardTitle>
                    </CardHeader>
                     <CardContent className="flex-grow flex items-center justify-center text-muted-foreground">
                        <p>Alternate & Corresponding Angles</p>
                    </CardContent>
                </Card>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Parallel Lines Properties</DialogTitle>
              </DialogHeader>
              <ParallelLinesVisualizer />
            </DialogContent>
        </Dialog>
         <Dialog>
            <DialogTrigger asChild>
                <Card className="cursor-pointer hover:border-primary transition-colors h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Triangle Similarity</CardTitle>
                    </CardHeader>
                     <CardContent className="flex-grow flex items-center justify-center text-muted-foreground">
                        <p>AAA, SAS, SSS</p>
                    </CardContent>
                </Card>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Triangle Similarity</DialogTitle>
              </DialogHeader>
              <SimilarityVisualizer />
            </DialogContent>
        </Dialog>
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

    
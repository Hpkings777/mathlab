
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { trigonometryCourse } from '@/lib/courses/trigonometry';
import ModulePage from './module-page';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

const TrigonometryTools = () => {
    const [angle, setAngle] = useState(30);

    const radians = angle * (Math.PI / 180);
    const sinValue = Math.sin(radians);
    const cosValue = Math.cos(radians);
    const tanValue = Math.tan(radians);

    // Handle the case where tan is infinite (at 90, 270 degrees, etc.)
    const displayTan = Math.abs(cosValue) < 1e-10 ? 'Undefined' : tanValue.toFixed(4);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Unit Circle Simulator</CardTitle>
                <CardDescription>Adjust the angle to see how sine, cosine, and tangent values change on the unit circle.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    <Label htmlFor="angle-input">Angle in Degrees: {angle}°</Label>
                    <div className="flex items-center gap-4">
                        <Slider
                            id="angle-slider"
                            value={[angle]}
                            onValueChange={(val) => setAngle(val[0])}
                            min={0}
                            max={360}
                            step={1}
                        />
                        <Input
                            id="angle-input"
                            type="number"
                            value={angle}
                            onChange={(e) => setAngle(Number(e.target.value))}
                            className="w-24"
                            min="0"
                            max="360"
                        />
                    </div>
                </div>

                 <div className="w-full flex items-center justify-center p-4 bg-muted/30 rounded-md">
                    <svg viewBox="0 0 200 200" className="w-56 h-56">
                        {/* Grid */}
                        <defs>
                            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--border) / 0.5)" strokeWidth="0.5"/>
                            </pattern>
                        </defs>
                        <rect width="200" height="200" fill="url(#grid)" />

                        {/* Circle and Axes */}
                        <circle cx="100" cy="100" r="80" stroke="hsl(var(--border))" fill="none" strokeWidth="1"/>
                        <line x1="0" y1="100" x2="200" y2="100" stroke="hsl(var(--foreground) / 0.3)" strokeWidth="1" />
                        <line x1="100" y1="0" x2="100" y2="200" stroke="hsl(var(--foreground) / 0.3)" strokeWidth="1" />
                        
                        {/* Radius Line */}
                        <line x1="100" y1="100" x2={100 + 80 * cosValue} y2={100 - 80 * sinValue} stroke="hsl(var(--primary))" strokeWidth="2"/>
                        
                        {/* Angle Arc */}
                        <path d={`M 180 100 A 80 80 0 ${angle > 180 ? 1 : 0} 0 ${100 + 80 * cosValue} ${100 - 80 * sinValue}`} fill="hsl(var(--primary) / 0.2)" />
                        <text x="125" y="90" textAnchor="middle" fontSize="10" fill="hsl(var(--foreground))">{angle}°</text>

                        {/* Sin line (vertical) */}
                        <line x1={100 + 80 * cosValue} y1="100" x2={100 + 80 * cosValue} y2={100 - 80 * sinValue} stroke="hsl(var(--accent))" strokeWidth="1.5" strokeDasharray="3 3"/>
                        <text x={100 + 80 * cosValue + 15} y={100 - 40 * sinValue} fill="hsl(var(--foreground))" fontSize="10">sin: {sinValue.toFixed(2)}</text>
                        
                         {/* Cos line (horizontal) */}
                        <line x1="100" y1="100" x2={100 + 80 * cosValue} y2="100" stroke="hsl(var(--chart-2))" strokeWidth="1.5" strokeDasharray="3 3"/>
                        <text x={100 + 40 * cosValue} y="115" fill="hsl(var(--foreground))" fontSize="10">cos: {cosValue.toFixed(2)}</text>

                        {/* The point */}
                        <circle cx={100 + 80 * cosValue} cy={100 - 80 * sinValue} r="3" fill="hsl(var(--primary))" />
                    </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <Card className="bg-muted/50">
                        <CardHeader>
                            <CardTitle className="text-lg text-accent">Sine</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-mono font-bold">{sinValue.toFixed(4)}</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-muted/50">
                        <CardHeader>
                            <CardTitle className="text-lg text-chart-2">Cosine</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-mono font-bold">{cosValue.toFixed(4)}</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-muted/50">
                        <CardHeader>
                            <CardTitle className="text-lg text-primary">Tangent</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-mono font-bold">{displayTan}</p>
                        </CardContent>
                    </Card>
                </div>
            </CardContent>
        </Card>
    );
}

export default function Trigonometry() {
  return (
    <ModulePage
        title="Trigonometry"
        tool={<TrigonometryTools />}
        course={trigonometryCourse}
        defaultTab='tools'
        toolTitle='Unit Circle'
    />
  );
}

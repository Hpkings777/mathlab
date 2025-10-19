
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
                <CardTitle>Trigonometric Ratios Calculator</CardTitle>
                <CardDescription>Enter an angle in degrees to find its sine, cosine, and tangent.</CardDescription>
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
                    <svg viewBox="0 0 200 200" className="w-48 h-48">
                        <circle cx="100" cy="100" r="80" stroke="hsl(var(--border))" fill="none" strokeWidth="1"/>
                        <line x1="100" y1="100" x2={100 + 80 * cosValue} y2={100 - 80 * sinValue} stroke="hsl(var(--primary))" strokeWidth="2"/>
                        <path d={`M 100 100 L 180 100 A 80 80 0 ${angle > 180 ? 1 : 0} 1 ${100 + 80 * cosValue} ${100 - 80 * sinValue}`} fill="hsl(var(--primary) / 0.2)" />
                        <text x="100" y="95" textAnchor="middle" fontSize="12">{angle}°</text>
                        {/* Sin line */}
                        <line x1={100 + 80 * cosValue} y1="100" x2={100 + 80 * cosValue} y2={100 - 80 * sinValue} stroke="hsl(var(--accent))" strokeWidth="1.5" strokeDasharray="3 3"/>
                         {/* Cos line */}
                        <line x1="100" y1="100" x2={100 + 80 * cosValue} y2="100" stroke="hsl(var(--chart-2))" strokeWidth="1.5" strokeDasharray="3 3"/>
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
        toolTitle='Tools'
    />
  );
}

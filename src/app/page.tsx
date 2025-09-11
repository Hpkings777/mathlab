
'use client';

import { useState } from 'react';
import {
  Calculator,
  FunctionSquare,
  Library,
  Sparkles,
  Sigma,
  Pi,
  Orbit,
  FlaskConical,
  Baseline,
  AreaChart,
  Grid3x3,
  BookOpen,
} from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { AnimatedLogo } from '@/components/icons';
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';

import CalculatorComponent from '@/components/calculator';
import GraphPlotter from '@/components/graph-plotter';
import FormulaLibrary from '@/components/formula-library';
import AiSolver from '@/components/ai-solver';
import LinearAlgebra from '@/components/linear-algebra';
import Algebra from '@/components/algebra';
import Courses from '@/components/courses';
import TestMode from '@/components/test-mode';
import { Separator } from '@/components/ui/separator';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

type Module =
  | 'calculator'
  | 'algebra'
  | 'geometry'
  | 'trigonometry'
  | 'calculus'
  | 'probability'
  | 'linear-algebra'
  | 'graphing'
  | 'formulas'
  | 'ai-solver'
  | 'test-mode'
  | 'courses';

const PlaceholderModule = ({ title }: { title: string }) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">
        This module is under construction. Check out the{' '}
        <span className="font-semibold text-primary">Courses</span> section for
        interactive lessons on this topic!
      </p>
    </CardContent>
  </Card>
);

export default function Home() {
  const [activeModule, setActiveModule] = useState<Module>('algebra');

  const renderModule = () => {
    switch (activeModule) {
      case 'calculator':
        return <CalculatorComponent />;
      case 'graphing':
        return <GraphPlotter />;
      case 'formulas':
        return <FormulaLibrary />;
      case 'ai-solver':
        return <AiSolver />;
      case 'linear-algebra':
        return <LinearAlgebra />;
      case 'algebra':
        return <Algebra />;
      case 'courses':
        return <Courses />;
      case 'test-mode':
        return <TestMode />;
      case 'geometry':
        return <PlaceholderModule title="Geometry" />;
      case 'trigonometry':
        return <PlaceholderModule title="Trigonometry" />;
      case 'calculus':
        return <PlaceholderModule title="Calculus" />;
      case 'probability':
        return <PlaceholderModule title="Probability & Statistics" />;
      default:
        return <Algebra />;
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <AnimatedLogo className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold tracking-tighter">MathLab</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('algebra')}
                isActive={activeModule === 'algebra'}
                tooltip="Algebra"
              >
                <Sigma />
                <span>Algebra</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('geometry')}
                isActive={activeModule === 'geometry'}
                tooltip="Geometry"
              >
                <Orbit />
                <span>Geometry</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('trigonometry')}
                isActive={activeModule === 'trigonometry'}
                tooltip="Trigonometry"
              >
                <Pi />
                <span>Trigonometry</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('calculus')}
                isActive={activeModule === 'calculus'}
                tooltip="Calculus"
              >
                <Baseline />
                <span>Calculus</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('probability')}
                isActive={activeModule === 'probability'}
                tooltip="Probability & Stats"
              >
                <AreaChart />
                <span>Probability & Stats</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('linear-algebra')}
                isActive={activeModule === 'linear-algebra'}
                tooltip="Linear Algebra"
              >
                <Grid3x3 />
                <span>Linear Algebra</span>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <Separator className="my-2" />

            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('courses')}
                isActive={activeModule === 'courses'}
                tooltip="Courses"
              >
                <BookOpen />
                <span>Courses</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('graphing')}
                isActive={activeModule === 'graphing'}
                tooltip="Graphing"
              >
                <FunctionSquare />
                <span>Graph Plotter</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('calculator')}
                isActive={activeModule === 'calculator'}
                tooltip="Calculator"
              >
                <Calculator />
                <span>Calculator</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('formulas')}
                isActive={activeModule === 'formulas'}
                tooltip="Formula Library"
              >
                <Library />
                <span>Formula Library</span>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <Separator className="my-2" />
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('ai-solver')}
                isActive={activeModule === 'ai-solver'}
                tooltip="AI Solver"
              >
                <Sparkles />
                <span>AI Solver</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('test-mode')}
                isActive={activeModule === 'test-mode'}
                tooltip="Test Mode"
              >
                <FlaskConical />
                <span>Test Mode</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <ThemeToggle />
          <p className="text-xs text-muted-foreground group-data-[collapsible=icon]:hidden text-center w-full">
            HPkings
          </p>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:justify-end">
          <div className="flex w-full items-center justify-start gap-2">
            <SidebarTrigger className="md:hidden" />
            <h2 className="text-lg font-bold tracking-tighter sm:text-xl">
              MathLab
            </h2>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderModule()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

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
  Type,
  Component,
  AreaChart,
  Grid3x3,
} from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Logo } from '@/components/icons';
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
import { Separator } from '@/components/ui/separator';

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
  | 'test-mode';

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
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold">Algebra Module</h2>
          </div>
        );
      case 'geometry':
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold">Geometry Module</h2>
          </div>
        );
      case 'trigonometry':
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold">Trigonometry Module</h2>
          </div>
        );
      case 'calculus':
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold">Calculus Module</h2>
          </div>
        );
      case 'probability':
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold">Probability & Statistics</h2>
          </div>
        );
      case 'test-mode':
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold">Test Mode</h2>
          </div>
        );
      default:
        return <CalculatorComponent />;
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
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
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:justify-end">
          <SidebarTrigger className="md:hidden" />
          {/* We can add breadcrumbs or page title here later */}
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderModule()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

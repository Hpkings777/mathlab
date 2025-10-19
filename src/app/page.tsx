
'use client';

import { useState, useEffect } from 'react';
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
  Triangle,
  MessageSquareQuote,
  Camera,
  Atom,
  TextQuote,
  Info,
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
import GraphPlotterWrapper from '@/components/graph-plotter-wrapper';
import FormulaLibrary from '@/components/formula-library';
import AiSolver from '@/components/ai-solver';
import LinearAlgebra from '@/components/linear-algebra';
import Algebra from '@/components/algebra';
import Geometry from '@/components/geometry';
import Trigonometry from '@/components/trigonometry';
import Calculus from '@/components/calculus';
import Probability from '@/components/probability';
import TestMode from '@/components/test-mode';
import { Separator } from '@/components/ui/separator';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import WordProblemSolver from '@/components/word-problem-solver';
import ErrorFinder from '@/components/error-finder';
import CalculusPhysics from '@/components/calculus-physics';
import PdeSolver from '@/components/pde-solver';
import MathConverter from '@/components/math-converter';
import { SVGProps } from 'react';
import LoadingAnimation from '@/components/loading-animation';
import About from '@/components/about';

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
  | 'word-problem-solver'
  | 'test-mode'
  | 'error-finder'
  | 'calculus-physics'
  | 'pde-solver'
  | 'math-converter'
  | 'about';

const PlaceholderModule = ({ title }: { title: string }) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">
        This module is under construction.
      </p>
    </CardContent>
  </Card>
);

const PartialIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
        <path d="M18 4a4 4 0 0 1 0 8c0 2-2 4-2 4" />
        <path d="M12 4a4 4 0 0 0 0 8c0 2 2 4 2 4" />
        <path d="M6 4h12" />
        <path d="M6 12h12" />
        <path d="M10 20l4-16" />
    </svg>
);


export default function Home() {
  const [activeModule, setActiveModule] = useState<Module>('algebra');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000); // Show loading for 3 seconds

    return () => clearTimeout(timer);
  }, []);


  const renderModule = () => {
    switch (activeModule) {
      case 'calculator':
        return <CalculatorComponent />;
      case 'graphing':
        return <GraphPlotterWrapper />;
      case 'formulas':
        return <FormulaLibrary />;
      case 'ai-solver':
        return <AiSolver />;
      case 'word-problem-solver':
        return <WordProblemSolver />;
      case 'error-finder':
        return <ErrorFinder />;
      case 'linear-algebra':
        return <LinearAlgebra />;
      case 'algebra':
        return <Algebra />;
      case 'test-mode':
        return <TestMode />;
      case 'geometry':
        return <Geometry />;
      case 'trigonometry':
        return <Trigonometry />;
      case 'calculus':
        return <Calculus />;
      case 'probability':
        return <Probability />;
      case 'calculus-physics':
        return <CalculusPhysics />;
      case 'pde-solver':
        return <PdeSolver />;
      case 'math-converter':
        return <MathConverter />;
      case 'about':
        return <About />;
      default:
        return <Algebra />;
    }
  };

  if (loading) {
    return <LoadingAnimation />;
  }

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
                tooltip="Algebra is the intellectual instrument for rendering clear the quantitative aspects of the world."
              >
                <Sigma />
                <span>Algebra</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('geometry')}
                isActive={activeModule === 'geometry'}
                tooltip="The knowledge of which geometry aims is the knowledge of the eternal."
              >
                <Triangle />
                <span>Geometry</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('trigonometry')}
                isActive={activeModule === 'trigonometry'}
                tooltip="There is perhaps nothing which so occupies the middle position of mathematics as trigonometry."
              >
                <Pi />
                <span>Trigonometry</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('calculus')}
                isActive={activeModule === 'calculus'}
                tooltip="Calculus is the language God wrote the universe in."
              >
                <Baseline />
                <span>Calculus</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('probability')}
                isActive={activeModule === 'probability'}
                tooltip="Probability is the very guide of life."
              >
                <AreaChart />
                <span>Probability & Stats</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('linear-algebra')}
                isActive={activeModule === 'linear-algebra'}
                tooltip="Matrix algebra is a powerful tool for solving systems of equations and representing complex data."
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
                tooltip="A picture is worth a thousand words, especially in mathematics."
              >
                <FunctionSquare />
                <span>Graph Plotter</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('calculator')}
                isActive={activeModule === 'calculator'}
                tooltip="For the quick checks and balances of your mathematical journey."
              >
                <Calculator />
                <span>Calculator</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('formulas')}
                isActive={activeModule === 'formulas'}
                tooltip="A formula is a shorthand for a story."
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
                tooltip="Harnessing AI's intelligence to unravel the complexity of equations."
              >
                <Sparkles />
                <span>AI Equation Solver</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('word-problem-solver')}
                isActive={activeModule === 'word-problem-solver'}
                tooltip="Translating real-world stories into the language of mathematics with AI."
              >
                <MessageSquareQuote />
                <span>AI Word Problem Solver</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('error-finder')}
                isActive={activeModule === 'error-finder'}
                tooltip="Let AI be a second pair of eyes to help you learn from your mistakes."
              >
                <Camera />
                <span>AI Error Finder</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('math-converter')}
                isActive={activeModule === 'math-converter'}
                tooltip="Convert computer-style math into beautiful, copy-able LaTeX with AI."
              >
                <TextQuote />
                <span>AI Math Converter</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('calculus-physics')}
                isActive={activeModule === 'calculus-physics'}
                tooltip="Where the language of change meets the laws of the universe."
              >
                <Atom />
                <span>Calculus Physics</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('pde-solver')}
                isActive={activeModule === 'pde-solver'}
                tooltip="Solving the equations that describe the universe's most complex systems."
              >
                <PartialIcon />
                <span>Partial Differentiation</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('test-mode')}
                isActive={activeModule === 'test-mode'}
                tooltip="Put your knowledge to the ultimate test."
              >
                <FlaskConical />
                <span>Test Mode</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <Separator className="my-2" />
             <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveModule('about')}
                isActive={activeModule === 'about'}
                tooltip="Learn more about MathLab's features."
              >
                <Info />
                <span>About</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
          <div className="flex w-full items-center justify-start gap-2">
            <SidebarTrigger className="md:hidden" />
            <h2 className="text-lg font-bold tracking-tighter sm:text-xl">
              MathLab
            </h2>
          </div>
          <ThemeToggle />
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderModule()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

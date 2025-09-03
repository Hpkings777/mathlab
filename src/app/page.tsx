import { Calculator, FunctionSquare, Library, Sparkles } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ThemeToggle } from '@/components/theme-toggle';
import { Logo } from '@/components/icons';
import CalculatorComponent from '@/components/calculator';
import GraphPlotter from '@/components/graph-plotter';
import FormulaLibrary from '@/components/formula-library';
import AiSolver from '@/components/ai-solver';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center p-4 md:p-8">
      <div className="w-full max-w-5xl">
        <header className="flex items-center justify-between pb-8">
          <div className="flex items-center gap-4">
            <Logo className="h-10 w-10 text-primary" />
            <h1 className="text-2xl font-bold tracking-tighter md:text-4xl">
              MathLab MVP
            </h1>
          </div>
          <ThemeToggle />
        </header>

        <main>
          <Tabs defaultValue="calculator" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
              <TabsTrigger value="calculator">
                <Calculator className="mr-2 h-4 w-4" /> Calculator
              </TabsTrigger>
              <TabsTrigger value="plotter">
                <FunctionSquare className="mr-2 h-4 w-4" /> Graph Plotter
              </TabsTrigger>
              <TabsTrigger value="formulas">
                <Library className="mr-2 h-4 w-4" /> Formula Library
              </TabsTrigger>
              <TabsTrigger value="ai-solver">
                <Sparkles className="mr-2 h-4 w-4" /> AI Solver
              </TabsTrigger>
            </TabsList>
            <TabsContent value="calculator" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Expression Calculator</CardTitle>
                </CardHeader>
                <CardContent>
                  <CalculatorComponent />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="plotter" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>2D Function Graph Plotter</CardTitle>
                </CardHeader>
                <CardContent>
                  <GraphPlotter />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="formulas" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Formula Library</CardTitle>
                </CardHeader>
                <CardContent>
                  <FormulaLibrary />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="ai-solver" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI Problem Solver</CardTitle>
                </CardHeader>
                <CardContent>
                  <AiSolver />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

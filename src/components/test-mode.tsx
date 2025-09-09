"use client";

import { useState, useTransition } from 'react';
import { generateTest, Question } from '@/ai/flows/generate-test-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle, Sparkles, Loader2, Lightbulb } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';
import katex from 'katex';
import React from 'react';

type GameState = 'config' | 'loading' | 'testing' | 'results';

const KatexDisplay = ({ math, block }: { math: string; block: boolean }) => {
  const html = React.useMemo(() =>
    katex.renderToString(math, {
      throwOnError: false,
      displayMode: block,
      output: 'html',
    }), [math, block]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};

const MarkdownDisplay = ({ content }: { content: string }) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkMath]}
      components={{
        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
        // Handle math rendering
        code: ({node, inline, className, children, ...props}) => {
            const match = /language-(\w+)/.exec(className || '')
            if(!inline && match) {
              return <pre className="bg-muted/50 p-3 rounded-md my-4 overflow-x-auto"><code {...props}>{String(children)}</code></pre>
            }
            
            if (className === 'math-display' || className === 'math-inline') {
                return <KatexDisplay math={String(children)} block={className === 'math-display'} />
            }

            return <code className="bg-muted/50 px-1 py-0.5 rounded-sm font-mono" {...props}>{String(children)}</code>
        },
        math: ({ value }) => <KatexDisplay math={value} block={true} />,
        inlineMath: ({ value }) => <KatexDisplay math={value} block={false} />
      }}
      className="prose prose-sm dark:prose-invert max-w-none"
    >
      {content}
    </ReactMarkdown>
  );
};

export default function TestMode() {
  const [gameState, setGameState] = useState<GameState>('config');
  const [topic, setTopic] = useState('Algebra');
  const [numQuestions, setNumQuestions] = useState(5);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleStartTest = () => {
    setError(null);
    setGameState('loading');
    startTransition(async () => {
      try {
        const result = await generateTest({ topic, numQuestions });
        if (result.questions && result.questions.length > 0) {
          setQuestions(result.questions);
          setUserAnswers(Array(result.questions.length).fill(null));
          setCurrentQuestionIndex(0);
          setGameState('testing');
        } else {
          setError('The AI could not generate a test for this topic. Please try again.');
          setGameState('config');
        }
      } catch (e) {
        console.error(e);
        setError('An unexpected error occurred while generating the test.');
        setGameState('config');
      }
    });
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setGameState('results');
  };

  const handleRestart = () => {
    setGameState('config');
    setQuestions([]);
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
  }

  const score = userAnswers.reduce((correct, answer, index) => {
    return answer === questions[index].correctAnswerIndex ? correct + 1 : correct;
  }, 0);

  if (gameState === 'config') {
    return (
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>Configure Your Test</CardTitle>
          <CardDescription>Select a topic and the number of questions to start your practice test.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
          <div className="space-y-2">
            <Label htmlFor="topic">Topic</Label>
            <Select value={topic} onValueChange={setTopic}>
              <SelectTrigger id="topic">
                <SelectValue placeholder="Select a topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Algebra">Algebra</SelectItem>
                <SelectItem value="Calculus">Calculus</SelectItem>
                <SelectItem value="Trigonometry">Trigonometry</SelectItem>
                <SelectItem value="Geometry">Geometry</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Number of Questions</Label>
            <RadioGroup defaultValue="5" value={String(numQuestions)} onValueChange={(val) => setNumQuestions(Number(val))} className="flex gap-4">
              {[3, 5, 10].map(num => (
                <div key={num} className="flex items-center space-x-2">
                  <RadioGroupItem value={String(num)} id={`q-${num}`} />
                  <Label htmlFor={`q-${num}`}>{num}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleStartTest} className="w-full" size="lg">
            <Sparkles className="mr-2" /> Start Test
          </Button>
        </CardFooter>
      </Card>
    );
  }

  if (gameState === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <h2 className="text-xl font-semibold text-muted-foreground">Generating your test...</h2>
        <p>Your AI-powered exam is being created!</p>
      </div>
    )
  }

  if (gameState === 'testing' && questions.length > 0) {
    const question = questions[currentQuestionIndex];
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Question {currentQuestionIndex + 1} of {questions.length}</CardTitle>
          <CardDescription>Topic: {topic}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-lg font-medium p-4 border rounded-lg bg-muted/20">
            <MarkdownDisplay content={question.questionText} />
          </div>
          <RadioGroup
            value={userAnswers[currentQuestionIndex]?.toString()}
            onValueChange={(val) => handleAnswerSelect(Number(val))}
            className="space-y-2"
          >
            {question.options.map((option, index) => (
              <Label key={index} className="flex items-center gap-4 p-4 border rounded-md cursor-pointer hover:bg-muted/50 has-[:checked]:bg-accent has-[:checked]:border-primary">
                <RadioGroupItem value={index.toString()} />
                <MarkdownDisplay content={option} />
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>Previous</Button>
          {currentQuestionIndex < questions.length - 1 ? (
            <Button onClick={handleNext}>Next</Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">Submit Test</Button>
          )}
        </CardFooter>
      </Card>
    );
  }

  if (gameState === 'results') {
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader className="items-center text-center">
          <CardTitle className="text-3xl">Test Complete!</CardTitle>
          <CardDescription>You scored</CardDescription>
          <p className="text-5xl font-bold text-primary">{score} / {questions.length}</p>
        </CardHeader>
        <CardContent>
          <h3 className="text-xl font-semibold mb-4 text-center">Review Your Answers</h3>
          <Accordion type="single" collapsible className="w-full">
            {questions.map((q, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                  <div className="flex items-center gap-3 w-full">
                    {userAnswers[index] === q.correctAnswerIndex ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive" />
                    )}
                    <span className="font-medium">Question {index + 1}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-4 p-4 border rounded-md bg-muted/20">
                        <div className="font-medium">
                            <MarkdownDisplay content={q.questionText} />
                        </div>
                        <p>Your answer: <span className={userAnswers[index] === q.correctAnswerIndex ? 'text-green-500' : 'text-destructive'}><MarkdownDisplay content={q.options[userAnswers[index]!]} /></span></p>
                        <p>Correct answer: <span className="text-green-500"><MarkdownDisplay content={q.options[q.correctAnswerIndex]} /></span></p>
                        <Card className="bg-background/50">
                            <CardHeader className="flex-row items-center gap-2 space-y-0">
                                <Lightbulb className="h-5 w-5 text-yellow-400" />
                                <CardTitle className="text-md">Explanation</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <MarkdownDisplay content={q.explanation} />
                            </CardContent>
                        </Card>
                    </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
        <CardFooter>
            <Button onClick={handleRestart} className="w-full">Take Another Test</Button>
        </CardFooter>
      </Card>
    );
  }

  return null;
}

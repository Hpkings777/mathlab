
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
import { BlockMath, InlineMath } from 'react-katex';
import React from 'react';
import { Slider } from '@/components/ui/slider';

type GameState = 'config' | 'loading' | 'testing' | 'results';

const MarkdownDisplay = ({ content }: { content: string }) => {
    const parts = content.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$)/g);

    return (
      <div className="prose prose-sm dark:prose-invert max-w-none leading-relaxed">
        {parts.map((part, index) => {
          if (part.startsWith('$$') && part.endsWith('$$')) {
            return <BlockMath key={index} math={part.slice(2, -2)} />;
          }
          if (part.startsWith('$') && part.endsWith('$')) {
            return <InlineMath key={index} math={part.slice(1, -1)} />;
          }
          const lines = part.split('\n').map((line, lineIndex) => {
              if (line.startsWith('* ')) {
                  return <li key={lineIndex}>{line.substring(2)}</li>;
              }
              return <React.Fragment key={lineIndex}>{line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}<br/></React.Fragment>;
          });

          if (lines.some(l => l.type === 'li')) {
              return <ul key={index} className="list-disc pl-5 my-4">{lines}</ul>
          }

          return <p key={index}>{lines}</p>;
        })}
      </div>
    );
};


export default function TestMode() {
  const [gameState, setGameState] = useState<GameState>('config');
  const [topic, setTopic] = useState('Algebra');
  const [numQuestions, setNumQuestions] = useState(10);
  const [difficulty, setDifficulty] = useState('Medium');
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
        const result = await generateTest({ topic, numQuestions, difficulty });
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
    // Do not score the bonus question in 'Hard' mode
    if (difficulty === 'Hard' && index === questions.length - 1) {
      return correct;
    }
    if (answer === questions[index].correctAnswerIndex) {
      return correct + 1;
    }
    return correct;
  }, 0);

  const scoredQuestionsCount = difficulty === 'Hard' && questions.length > 0 ? questions.length - 1 : questions.length;


  if (gameState === 'config') {
    return (
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>Configure Your Test</CardTitle>
          <CardDescription>Select a topic, difficulty, and the number of questions to start your practice test.</CardDescription>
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
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger id="difficulty">
                <SelectValue placeholder="Select a difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Easy">Easy</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
                <Label>Number of Questions</Label>
                <span className="font-bold text-primary text-lg">{numQuestions}</span>
            </div>
            <Slider
                value={[numQuestions]}
                onValueChange={(val) => setNumQuestions(val[0])}
                min={10}
                max={100}
                step={1}
            />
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
    const isBonusQuestion = currentQuestionIndex === questions.length - 1 && difficulty === 'Hard';

    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>
            {isBonusQuestion ? `Bonus Question!` : `Question ${currentQuestionIndex + 1} of ${questions.length}`}
          </CardTitle>
          <CardDescription>Topic: {topic} | Difficulty: {difficulty}</CardDescription>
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
          <p className="text-5xl font-bold text-primary">{score} / {scoredQuestionsCount}</p>
        </CardHeader>
        <CardContent>
          <h3 className="text-xl font-semibold mb-4 text-center">Review Your Answers</h3>
          <Accordion type="single" collapsible className="w-full">
            {questions.map((q, index) => {
              const isBonus = index === questions.length - 1 && difficulty === 'Hard';
              const isCorrect = userAnswers[index] === q.correctAnswerIndex;
              return (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                  <div className="flex items-center gap-3 w-full">
                    {isBonus ? (
                        <Sparkles className="h-5 w-5 text-yellow-400" />
                    ) : isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive" />
                    )}
                    <span className="font-medium">{isBonus ? "Bonus: Unsolved Problem" : `Question ${index + 1}`}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-4 p-4 border rounded-md bg-muted/20">
                        <div className="font-medium">
                            <MarkdownDisplay content={q.questionText} />
                        </div>
                        {!isBonus && (
                            <>
                                <p>Your answer: <span className={isCorrect ? 'text-green-500' : 'text-destructive'}>{userAnswers[index] !== null ? <MarkdownDisplay content={q.options[userAnswers[index]!]} /> : "No answer"}</span></p>
                                {!isCorrect && <p>Correct answer: <span className="text-green-500"><MarkdownDisplay content={q.options[q.correctAnswerIndex]} /></span></p>}
                            </>
                        )}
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
            )})}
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

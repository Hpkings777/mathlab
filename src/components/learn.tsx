
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Course, Topic, ContentItem, Question } from '@/lib/course';
import { useState } from 'react';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Lightbulb, CheckCircle, XCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import React from 'react';

const MarkdownDisplay = ({ content }: { content: string }) => {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        components={{
          p: ({ node, ...props }) => <p className="mb-4 last:mb-0" {...props} />,
          math: ({ children }) => {
            const math = String(children).trim();
            return <BlockMath math={math} />;
          },
          inlineMath: ({ children }) => {
            const math = String(children).trim();
            return <InlineMath math={math} />;
          },
           // Handle lists
          ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-4" {...props} />,
          ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-4" {...props} />,
          li: ({ node, ...props }) => <li className="mb-2" {...props} />,
        }}
        className="prose prose-sm dark:prose-invert max-w-none leading-relaxed"
      >
        {content}
      </ReactMarkdown>
    );
  };
  

const QuestionCard = ({ question }: { question: Question }) => {
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const isCorrect = selectedAnswer === question.correctAnswer;
  
    const handleSubmit = () => {
      if (selectedAnswer !== null) {
        setIsSubmitted(true);
      }
    };

    const handleRetry = () => {
        setSelectedAnswer(null);
        setIsSubmitted(false);
    }
  
    return (
      <Card className="my-6 bg-muted/30 border-l-4 border-primary">
        <CardHeader>
            <CardTitle className='text-lg font-bold'>🧠 Quick Check</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="mb-4 text-base">
                <MarkdownDisplay content={question.questionText} />
            </div>
            <RadioGroup
                onValueChange={(val) => {
                    setSelectedAnswer(val);
                    setIsSubmitted(false);
                }}
                value={selectedAnswer ?? undefined}
                disabled={isSubmitted}
                className="space-y-3"
            >
                {question.options?.map((option: string, index: number) => (
                <div key={index} className="flex items-center space-x-3 rounded-md border p-4 transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:checked]:shadow-sm">
                    <RadioGroupItem value={option} id={`${question.questionText}-${index}`} />
                    <Label htmlFor={`${question.questionText}-${index}`} className="flex-1 cursor-pointer text-base">
                        <MarkdownDisplay content={option} />
                    </Label>
                </div>
                ))}
            </RadioGroup>
            
            {!isSubmitted && (
                 <Button onClick={handleSubmit} disabled={selectedAnswer === null} className="mt-6 font-bold">
                    Check Answer
                </Button>
            )}

            {isSubmitted && (
                <div className="mt-6 space-y-4">
                    {isCorrect ? (
                        <div className="flex items-center text-green-500 font-bold p-3 rounded-md bg-green-500/10">
                            <CheckCircle className="mr-2" /> Correct! Great job!
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex items-center text-destructive font-bold p-3 rounded-md bg-destructive/10">
                                <XCircle className="mr-2" /> Not quite. The correct answer is:
                            </div>
                             <div className='rounded-md border-2 border-green-500 bg-green-500/10 p-3'>
                                <MarkdownDisplay content={question.correctAnswer as string} />
                            </div>
                        </div>
                    )}
                    <div className="mt-4 rounded-lg bg-background/50 p-4 border prose prose-sm dark:prose-invert max-w-none">
                        <p className='font-bold text-lg text-foreground mt-2'>💡 Explanation:</p>
                        <MarkdownDisplay content={question.explanation} />
                    </div>
                    <Button onClick={handleRetry} variant="secondary" className="mt-4">
                        Try Again
                    </Button>
                </div>
            )}
        </CardContent>
      </Card>
    );
};

const ContentBlock = ({ item, index }: { item: ContentItem, index: number }) => {
    if (typeof item === 'string') {
      return <div className='prose prose-sm dark:prose-invert max-w-none mb-4 text-base'><MarkdownDisplay content={item} /></div>;
    }
  
    switch (item.type) {
      case 'mnemonic':
        return (
          <div
            key={index}
            className="my-6 rounded-lg bg-yellow-400/10 border-l-4 border-yellow-400 p-4 dark:bg-yellow-900/20"
          >
            <h4 className="flex items-center font-bold text-yellow-600 dark:text-yellow-300">
              <Lightbulb className="mr-2 h-5 w-5" />
              {item.title}
            </h4>
            <div className="mt-2 text-lg prose prose-sm dark:prose-invert max-w-none">
              <MarkdownDisplay content={item.content} />
            </div>
          </div>
        );
      case 'example':
        return (
          <div
            key={index}
            className="my-6 rounded-lg bg-muted/50 p-4 border"
          >
            <h4 className="font-bold text-foreground mb-2 text-md">{item.title}</h4>
            <div className="mt-2 prose prose-sm dark:prose-invert max-w-none text-base">
              <MarkdownDisplay content={item.content} />
            </div>
          </div>
        );
      case 'tip':
        return (
          <div
            key={index}
            className="my-6 rounded-lg border-l-4 border-blue-500 bg-blue-500/10 p-4"
          >
            <h4 className="font-bold text-blue-600 dark:text-blue-400">
              {item.title}
            </h4>
            <div className="mt-2 prose prose-sm dark:prose-invert max-w-none text-base">
                 <MarkdownDisplay content={item.content} />
            </div>
          </div>
        );
      case 'question':
          return <QuestionCard question={item.question} />
      default:
        return null;
    }
};

export default function Learn({ module }: { module: Course }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="text-3xl font-bold">{module.title}</CardTitle>
        <CardDescription className="text-lg">{module.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Accordion type="single" collapsible className="w-full" defaultValue={module.topics[0].title}>
          {module.topics.map((topic) => (
            <AccordionItem key={topic.title} value={topic.title}>
              <AccordionTrigger className='text-2xl font-bold hover:no-underline'>
                <div className='flex items-center gap-3'>
                    <topic.icon className="h-8 w-8 text-primary" />
                    {topic.title}
                </div>
                </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 pt-4 border-l-2 border-primary/50 ml-4 pl-8">
                  <p className="text-muted-foreground text-base">{topic.description}</p>
                  <div>
                    {topic.content.map((item, index) => (
                      <ContentBlock key={index} item={item} index={index} />
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
